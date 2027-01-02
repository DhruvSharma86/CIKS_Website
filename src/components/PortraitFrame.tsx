import { useState } from "react";
import { UserRound } from "lucide-react";

type PortraitFrameProps = {
  /** Path relative to public/, e.g. "images/portraits/leadership/director.webp". */
  src?: string;
  /** Accessible alt text for the portrait photograph. */
  alt: string;
  /** CSS object-position for portrait cropping, e.g. "50% 20%". */
  objectPosition?: string;
  /** Text displayed inside the frame when no photograph exists or fails to load. */
  placeholder: string;
  /** Optional extra CSS class (e.g. "is-leader" or "is-student"). */
  className?: string;
};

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
            draggable={false}
            src={import.meta.env.BASE_URL + src}
            alt={alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition }}
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="portrait-frame-empty"
            role="img"
            aria-label={placeholder}
          >
            <UserRound size={30} strokeWidth={1.15} aria-hidden="true" />
            <span>{placeholder}</span>
          </div>
        )}
      </div>
    </div>
  );
}
