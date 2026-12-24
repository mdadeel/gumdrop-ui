import { forwardRef, type CSSProperties, type ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";

export interface AspectRatioProps extends ComponentPropsWithoutRef<"div"> {
  /** Width divided by height. 16 / 9 for video, 1 for square, 4 / 3 for photos. */
  ratio?: number;
}

/** Keeps a box at a fixed shape while its content scales. Use it for images and video. */
export const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>(function AspectRatio(
  { ratio = 16 / 9, className, style, ...props },
  ref,
) {
  const merged: CSSProperties = { aspectRatio: String(ratio), ...style };
  return (
    <div
      ref={ref}
      data-slot="aspect-ratio"
      className={cn("gd-aspect-ratio", className)}
      style={merged}
      {...props}
    />
  );
});
AspectRatio.displayName = "AspectRatio";
