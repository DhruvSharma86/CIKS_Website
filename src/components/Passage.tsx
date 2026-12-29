// Two independent depths in front of the destination. The apertures are
// always open, so the same room is seen from either side of each threshold.
export function Passage() {
  return (
    <div className="crossing" aria-hidden="true">
      <svg width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="courtyard-arch" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.0019607843 .0017730496)"
              clipRule="evenodd"
              d="M0 0H510V564H0Z M86 564L87 506Q69 485 85 463L75 267L83 240L92 230L91 208L104 189Q91 145 111 134Q104 101 136 94Q136 64 174 67Q188 43 222 54Q231 42 248 34Q281 46 287 59Q315 50 333 79Q365 80 369 112Q395 119 391 152Q402 154 394 194L406 214L408 232L421 244L424 272L418 462Q404 485 423 502L403 544L403 564Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="arc-plane">
        <div className="jali left" />
        <div className="jali right" />
        <div className="arch" />
        <div className="threshold" />
      </div>
      <div className="timber-plane">
        <div className="panel left" />
        <div className="panel right" />
        <div className="beam" />
        <div className="post left" />
        <div className="post right" />
        <div className="sill" />
      </div>
    </div>
  );
}
