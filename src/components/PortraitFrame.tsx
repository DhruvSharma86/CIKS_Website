import { useState } from "react";
import { UserRound } from "lucide-react";

export type PortraitFrameProps = {
  /** Path relative to public/, e.g. "images/portraits/leadership/director.webp". */
  src?: string;
  /** Accessible alt text for the portrait photograph. */
  alt: string;
  /** CSS object-position for portrait cropping, e.g. "50% 20%". */
  objectPosition?: string;
  /** Text displayed inside the frame when no photograph exists or fails to load. */
  placeholder: string;
  /** Optional extra CSS class (e.g. "is-compact" or "is-director"). */
  className?: string;
};

/**
 * Reusable vertical 3:4 heritage portrait frame used across all 13 profiles:
 * King (Director), Queen, Bishop, Knight, Rook, and all 8 Founding A.S.T.R.Ā Pawns.
 * Automatically displays an elegant antique-gold placeholder when src is blank or fails to load.
 */
export function PortraitFrame({
  src,
  alt,
  objectPosition = "50% 20%",
  placeholder,
  className = "",
}: PortraitFrameProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div className={`portrait-frame-3x4 ${className}`.trim()}>
      <div className="portrait-frame-mat">
        {showImage ? (
          <img
            src={import.meta.env.BASE_URL + src}
            alt={alt}
            loading="lazy"
            style={{ objectPosition }}
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="portrait-frame-empty" role="img" aria-label={placeholder}>
            <UserRound size={30} strokeWidth={1.15} aria-hidden="true" />
            <span>{placeholder}</span>
          </div>
        )}
      </div>
    </div>
  );
}
