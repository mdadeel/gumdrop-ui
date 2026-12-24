import { describe, expect, it } from "vitest";
import light from "../../../tokens/src/light.json";
import dark from "../../../tokens/src/dark.json";
import { contrastRatio, parseHex, relativeLuminance } from "./color";

describe("default color tokens", () => {
  for (const [name, theme] of [["light", light], ["dark", dark]] as const) {
    it(`${name} has readable text, controls, and button states`, () => {
      const c = theme.color;
      for (const [foreground, background] of [
        [c.fg.$value, c.bg.$value],
        [c["fg-muted"].$value, c.bg.$value],
        [c["fg-muted"].$value, c.surface.$value],
        [c.fg.$value, c["surface-raised"].$value],
        [c["fg-muted"].$value, c["surface-raised"].$value],
        [c.fg.$value, c["surface-overlay"].$value],
        [c["fg-muted"].$value, c["surface-overlay"].$value],
        [c.fg.$value, c["surface-floating"].$value],
        [c["fg-muted"].$value, c["surface-floating"].$value],
        [c["accent-fg"].$value, c.accent.$value],
        [c["accent-fg"].$value, c["accent-hover"].$value],
        [c["danger-fg"].$value, c.danger.$value],
        [c["danger-fg"].$value, c["danger-hover"].$value],
        [c["success-fg"].$value, c.success.$value],
        [c.danger.$value, c.bg.$value],
        [c.danger.$value, c["surface-floating"].$value],
        [c.warning.$value, c.surface.$value],
        [c.warning.$value, c["surface-floating"].$value],
        [c.success.$value, c.bg.$value],
        [c.success.$value, c["surface-floating"].$value],
      ]) {
        expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5);
      }
      for (const token of [c["border-strong"].$value, c.ring.$value]) {
        expect(contrastRatio(token, c.bg.$value)).toBeGreaterThanOrEqual(3);
        expect(contrastRatio(token, c["surface-raised"].$value)).toBeGreaterThanOrEqual(3);
      }
    });
  }

  it("dark mode steps surfaces progressively lighter from bg to floating", () => {
    const c = dark.color;
    const steps = [
      c.bg.$value,
      c.surface.$value,
      c["surface-raised"].$value,
      c["surface-overlay"].$value,
      c["surface-floating"].$value,
    ].map((hex) => relativeLuminance(parseHex(hex)));

    for (let i = 1; i < steps.length; i++) {
      expect(steps[i]).toBeGreaterThan(steps[i - 1]!);
    }
  });
});
