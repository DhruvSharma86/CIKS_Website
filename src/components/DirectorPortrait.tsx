import { useState } from "react";
import type { DirectorPortraitConfig } from "../data/people";

/**
 * Editable Director portrait layer inside the scholarly chamber.
 * Supports three modes configured in src/data/people.ts:
 * - "seated": transparent portrait on the existing divan with optional foreground occlusion mask
 * - "framed": official portrait inside a traditional wooden & antique-gold frame
 * - "standing": transparent full-length portrait positioned near the bookshelf
 *
 * When config.src is empty (or fails to load), nothing is rendered so the approved
 * empty room remains intact without fabricating a likeness.
 */
export function DirectorPortrait({
  config,
}: {
  config: DirectorPortraitConfig;
}) {
  const [failed, setFailed] = useState(false);

  if (!config.src || failed) {
    return null;
  }

  const style = {
    left: config.left,
    bottom: config.bottom,
    width: config.width,
    justifyContent:
      config.align === "left"
        ? "flex-start"
        : config.align === "right"
          ? "flex-end"
          : "center",
  } as React.CSSProperties;

  return (
    <div
      className={`director-portrait-layer mode-${config.mode}${
        config.mode === "seated" && config.occlusion ? " has-occlusion" : ""
      }`}
      style={style}
    >
      <img
        src={import.meta.env.BASE_URL + config.src}
        alt={config.alt}
        loading="lazy"
        onError={() => setFailed(true)}
      />
      {config.mode === "seated" && config.occlusion && (
        <span className="portrait-occlusion" aria-hidden="true" />
      )}
    </div>
  );
}
