/**
 * Lightweight 8-segment nested curved paper sheet.
 * Deforms continuously across a smooth 3D arch rather than rotating as a rigid flat panel.
 * Supports either:
 * - scroll-driven progress (`0..1`) via inline style refs controlled by GSAP
 * - interactive CSS keyframe animation (`dir="forward" | "back"`)
 */
export function CurvedPageSheet({
  dir = "forward",
  mode = "interactive",
  segments = 8,
}: {
  dir?: "forward" | "back";
  mode?: "interactive" | "scroll";
  segments?: number;
}) {
  // Recursively nest segments so each strip hinges off its inner edge, creating continuous curvature.
  const renderNested = (depth: number): React.ReactNode => {
    if (depth > segments) return null;
    const isRoot = depth === 1;
    const shade = Math.round((depth / segments) * 18);
    return (
      <div
        className={`cps-seg ${isRoot ? "is-root" : "is-child"}`}
        data-seg={depth}
        style={
          {
            "--seg-depth": depth,
            "--seg-shade": `${shade}%`,
          } as React.CSSProperties
        }
      >
        {renderNested(depth + 1)}
      </div>
    );
  };

  return (
    <div
      className={`cps-layer is-${dir} mode-${mode}`}
      aria-hidden="true"
    >
      <div className="cps-shadow" />
      <div className="cps-sheet">{renderNested(1)}</div>
    </div>
  );
}
