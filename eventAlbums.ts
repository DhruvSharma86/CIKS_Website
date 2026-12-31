import { readFileSync, readdirSync } from "node:fs";
import { resolve, sep } from "node:path";
import sharp from "sharp";
import type { Plugin } from "vite";

const moduleId = "virtual:event-albums";
const root = resolve("events");
const image = /\.(webp|jpe?g|png|avif)$/i;
const collator = new Intl.Collator("en", { numeric: true });

// Only directories containing an event.json are public albums.
export function eventAlbums(): Plugin {
  let build = false;
  return {
    name: "event-albums",
    configResolved(config) {
      build = config.command === "build";
    },
    resolveId(id) {
      if (id === moduleId) return "\0" + id;
    },
    configureServer(server) {
      server.watcher.on("all", (change, file) => {
        if (
          (file === root || file.startsWith(root + sep)) &&
          (change === "unlinkDir" ||
            image.test(file) ||
            file.endsWith("event.json"))
        ) {
          const mod = server.moduleGraph.getModuleById("\0" + moduleId);
          if (mod) server.moduleGraph.invalidateModule(mod);
          server.ws.send({ type: "full-reload" });
        }
      });
    },
    async load(id) {
      if (id !== "\0" + moduleId) return;
      const albums = [];
      for (const path of readdirSync(root, {
        recursive: true,
        encoding: "utf8",
      })) {
        const parts = path.split(sep);
        if (parts.pop() !== "event.json") continue;
        const folder = parts.join("/");
        const {
          title,
          date,
          description = null,
          order = Number.MAX_SAFE_INTEGER,
          cover,
          alt = {},
        } = JSON.parse(readFileSync(resolve(root, path), "utf8"));
        const dated =
          typeof date === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(date) &&
          Number.isFinite(Date.parse(date)) &&
          new Date(date).toISOString().slice(0, 10) === date &&
          parts.length === 3 &&
          date.slice(0, 7) === parts.slice(0, 2).join("-");
        const pending =
          date === null && parts.length === 2 && parts[0] === "pending";
        if (
          (!dated && !pending) ||
          !Number.isSafeInteger(order) ||
          ![title, cover].every((v) => typeof v === "string" && v.trim()) ||
          (description !== null &&
            !(typeof description === "string" && description.trim()))
        )
          throw Error(
            path +
              ": check integer order, title, date, description, cover and folder. Use pending/name for an unconfirmed date.",
          );
        const dir = resolve(root, folder);
        const files = readdirSync(dir, { withFileTypes: true })
          .filter((f) => f.isFile() && image.test(f.name))
          .map((f) => f.name)
          .sort(collator.compare);
        if (!files.includes(cover))
          throw Error(path + ": missing cover " + cover);
        const photos = [];
        for (const [index, file] of [
          cover,
          ...files.filter((f) => f !== cover),
        ].entries()) {
          const full = resolve(dir, file);
          const input = sharp(full);
          const { width, height } = (await input.metadata()).autoOrient;
          const name = "album-" + index;
          const url = (source: Buffer, ext: string) =>
            "__PHOTO_" +
            this.emitFile({ type: "asset", name: name + "." + ext, source }) +
            "__";
          let src =
            "/events/" + [...parts, file].map(encodeURIComponent).join("/");
          let deliveredWidth = width;
          const sizes = [];
          if (build) {
            if (width > 1920 || height > 2560) {
              const result = await input
                .clone()
                .autoOrient()
                .resize(1920, 2560, { fit: "inside" })
                .webp({ quality: 92 })
                .toBuffer({ resolveWithObject: true });
              deliveredWidth = result.info.width;
              src = url(result.data, "webp");
            } else {
              src = url(readFileSync(full), file.split(".").pop()!);
            }
            for (const w of [480, 960, 1600]) {
              if (w >= deliveredWidth) break;
              const data = await input
                .clone()
                .autoOrient()
                .resize(w)
                .webp({ quality: 88 })
                .toBuffer();
              sizes.push([url(data, "webp"), w]);
            }
          }
          sizes.push([src, deliveredWidth]);
          photos.push({
            src,
            sizes,
            width,
            height,
            alt: alt[file] || title + " — photograph " + (index + 1),
          });
        }
        const [first, ...rest] = photos;
        albums.push({
          id: folder,
          order: pending ? order : 0,
          title,
          date,
          description,
          cover: first,
          gallery: rest,
        });
      }
      albums.sort(
        (a, b) =>
          (b.date ?? "").localeCompare(a.date ?? "") ||
          a.order - b.order ||
          collator.compare(a.id, b.id),
      );
      const data = JSON.stringify(albums).replace(
        /"__PHOTO_([\w$-]+)__"/g,
        "import.meta.ROLLUP_FILE_URL_$1",
      );
      return `const albums=${data};
        for(const album of albums) for(const photo of [album.cover,...album.gallery])
          photo.srcSet=photo.sizes.map(([url,w])=>url+" "+w+"w").join(", ");
        export default albums;`;
    },
  };
}
