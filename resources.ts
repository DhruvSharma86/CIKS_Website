import { existsSync, readFileSync, lstatSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";

// Only explicitly approved files are imported. Never copy the source directory.
export function publicDocuments(): Plugin {
  const id = "virtual:ciks-documents";
  return {
    name: "ciks-documents",
    resolveId(source) {
      if (source === id) return "\0" + id;
    },
    load(source) {
      if (source !== "\0" + id) return;
      const manifest = resolve("src/data/resources.json");
      this.addWatchFile(manifest);
      const docs = JSON.parse(readFileSync(manifest, "utf8"));
      const imports: string[] = [],
        entries: string[] = [];
      const ids = new Set<string>();
      for (const doc of docs) {
        if (doc.approved !== true) continue;
        const { filename, title, category } = doc;
        doc.id ??= filename ?? doc.external;
        if (typeof doc.id !== "string" || !doc.id.trim() || ids.has(doc.id))
          this.error("Approved resources need unique IDs in resources.json");
        ids.add(doc.id);
        if (!title?.trim() || !category?.trim())
          this.error("Each approved resource needs a title and category");
        if (doc.external !== undefined) {
          if (
            filename ||
            !URL.canParse(doc.external) ||
            new URL(doc.external).protocol !== "https:"
          )
            this.error(
              "Use a public HTTPS link without a filename in resources.json",
            );
          entries.push(
            JSON.stringify({ ...doc, url: doc.external, type: "Link" }),
          );
          continue;
        }
        if (!/^([\w-]+\/)*[\w.-]+\.pdf$/i.test(filename))
          this.error("Check the approved entry in resources.json");
        const file = resolve("resources", filename);
        this.addWatchFile(file);
        if (
          !existsSync(file) ||
          !lstatSync(file).isFile() ||
          readFileSync(file).subarray(0, 5).toString() !== "%PDF-"
        ) {
          this.warn("Omitting missing or invalid PDF " + filename);
          continue;
        }
        const name = "pdf" + imports.length;
        imports.push(
          "import " +
            name +
            " from " +
            JSON.stringify("/resources/" + filename + "?url&no-inline") +
            ";",
        );
        entries.push(
          "{..." + JSON.stringify(doc) + ',type:"PDF",url:' + name + "}",
        );
      }
      return (
        imports.join("\n") + "\nexport default [" + entries.join(",") + "];"
      );
    },
  };
}
