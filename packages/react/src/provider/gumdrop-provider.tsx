import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "../lib/cn";
import { getAccentPalette, isHexColor } from "../lib/color";

export type GumdropRadius = "none" | "sm" | "md" | "lg" | "full";
export type GumdropTheme = "light" | "dark";
export type GumdropFinish = "gel" | "flat";
export type GumdropDensity = "compact" | "default" | "comfortable";

export interface GumdropProviderProps extends Omit<HTMLAttributes<HTMLDivElement>, "style"> {
  /**
   * Brand color, as hex. Accent text color and hover shade are derived from it,
   * and every component using the accent updates. Defaults to the theme's
   * lagoon blue.
   */
  accent?: string;
  /** Corner radius for components that use the base radius. */
  radius?: GumdropRadius;
  /** CSS font-family for sans-serif UI text. Load the font yourself. */
  fontFamily?: string;
  /** Surface treatment: molded plastic and chrome, or plain fills. */
  finish?: GumdropFinish;
  /** Scales control heights. Touch devices keep full-size targets. */
  density?: GumdropDensity;
  /** Force light or dark for this subtree. Omit to inherit from the page. */
  theme?: GumdropTheme;
  /** Extra inline styles. Merged after the theme variables, so they win. */
  style?: CSSProperties;
  children?: ReactNode;
}

const RADIUS: Record<GumdropRadius, string> = {
  none: "var(--gd-radius-none)",
  sm: "var(--gd-radius-sm)",
  md: "var(--gd-radius-md)",
  lg: "var(--gd-radius-lg)",
  full: "var(--gd-radius-full)",
};

const DENSITY: Record<GumdropDensity, string> = { compact: "0.86", default: "1", comfortable: "1.14" };

const GumdropRootContext = createContext<HTMLElement | null>(null);

/**
 * The element of the nearest GumdropProvider, or null outside one.
 * Portaled components (Dialog, Select) mount here so they inherit the theme.
 * @internal
 */
export function useGumdropRoot(): HTMLElement | null {
  return useContext(GumdropRootContext);
}

/**
 * Scopes theme customization to a subtree. Wrap your app (or a section of it)
 * once; everything inside picks up the chosen accent, radius, and font.
 * Portaled overlays (dialogs, selects) are mounted inside the provider too,
 * so they keep the same theme.
 */
export const GumdropProvider = forwardRef<HTMLDivElement, GumdropProviderProps>(function GumdropProvider(
  {
    accent,
    radius,
    fontFamily,
    finish,
    density,
    theme,
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  const [root, setRoot] = useState<HTMLDivElement | null>(null);

  const mergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      setRoot(node);
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  const vars = useMemo(() => {
    const v: Record<string, string> = {};
    if (accent !== undefined) {
      if (!isHexColor(accent)) {
        const env = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process?.env?.NODE_ENV;
        if (env !== "production") {
          console.warn(
            `GumdropProvider: accent "${accent}" is not a valid hex color (#rgb or #rrggbb). Falling back to the default theme accent.`,
          );
        }
      } else {
        const palette = getAccentPalette(accent);
        v["--gd-color-accent"] = palette.accent;
        v["--gd-color-accent-fg"] = palette.accentForeground;
        v["--gd-color-accent-hover"] = palette.accentHover;
        // Lifted toward the text color in dark mode, where a deep accent would vanish.
        v["--gd-color-ring"] = `color-mix(in oklab, ${palette.accent} var(--gd-accent-mix), var(--gd-color-fg))`;
      }
    }
    if (radius !== undefined) {
      v["--gd-radius-base"] = RADIUS[radius];
    }
    if (fontFamily !== undefined) {
      v["--gd-font-sans"] = fontFamily;
    }
    if (density !== undefined) {
      v["--gd-density"] = DENSITY[density];
    }
    return v;
  }, [accent, radius, fontFamily, density]);

  return (
    <GumdropRootContext.Provider value={root}>
      <div
        {...rest}
        ref={mergedRef}
        className={cn("gd-root", className)}
        data-theme={theme}
        data-finish={finish}
        style={{ ...vars, ...style } as CSSProperties}
      >
        {children}
      </div>
    </GumdropRootContext.Provider>
  );
});
