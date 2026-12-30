import { Button, Field, Input, ToggleGroup, Toggle, getAccentPalette, isHexColor } from "@gumdrop-ui/react";
import { useState } from "react";
import { defaultAccent, defaultPreviewTheme, options } from "./previewTheme";
import { useTheme } from "./site";

export const flavors = [
  ["Lagoon", undefined], ["Blueberry", "#2f5fd0"], ["Grape", "#7446b8"], ["Strawberry", "#c42a52"],
  ["Tangerine", "#c2500a"], ["Lime", "#4b7a12"], ["Graphite", "#53565f"],
] as const;

const labels = { radius: "Corners", finish: "Finish", density: "Density", font: "Typeface", mode: "Mode" };
const names: Record<string, string> = { none: "Square", sm: "Small", md: "Medium", lg: "Large", full: "Round", gel: "Gel", flat: "Flat", compact: "Compact", comfortable: "Roomy", light: "Light", dark: "Dark", system: "System", default: "Standard" };

/** The control panel. `full` adds the custom color, typeface, and reset. */
export function ThemePanel({ full = false }: { full?: boolean }) {
  const [theme, setTheme] = useTheme();
  const [draft, setDraft] = useState(theme.accent ?? defaultAccent);
  // Follow outside accent changes (reset, another panel) during render rather than in an effect.
  const [syncedAccent, setSyncedAccent] = useState(theme.accent);
  if (syncedAccent !== theme.accent) { setSyncedAccent(theme.accent); setDraft(theme.accent ?? defaultAccent); }
  const valid = isHexColor(draft);
  const contrast = valid ? getAccentPalette(draft).contrast : 0;
  const settings = (Object.keys(labels) as (keyof typeof labels)[]).filter((key) => full || key !== "font");
  return (
    <div className="panel-body">
      <div className="setting">
        <span className="setting__label" id="flavor-label">Color</span>
        <div className="flavors" role="group" aria-labelledby="flavor-label">
          {flavors.map(([name, accent]) => (
            <button key={name} type="button" className="gumdrop" aria-label={name} title={name} aria-pressed={theme.accent === accent}
              style={{ "--drop": accent ?? defaultAccent } as React.CSSProperties} onClick={() => setTheme({ accent })} />
          ))}
        </div>
      </div>
      {full && (
        <div className="setting">
          <span className="setting__label">Your own</span>
          <Field label="Hex value" className="hex-field" error={valid ? undefined : "Use a value like #7446b8."} description={valid ? `Label contrast ${contrast.toFixed(1)}:1` : undefined}>
            <Input value={draft} spellCheck={false} onChange={(e) => { setDraft(e.target.value); if (isHexColor(e.target.value)) setTheme({ accent: e.target.value.startsWith("#") ? e.target.value : `#${e.target.value}` }); }} />
          </Field>
        </div>
      )}
      {settings.map((key) => (
        <div className="setting" key={key}>
          <span className="setting__label">{labels[key]}</span>
          <ToggleGroup joined aria-label={labels[key]} value={[theme[key]]} onValueChange={(next) => { if (next[0]) setTheme({ [key]: next[0] }); }}>
            {options[key].map((value) => <Toggle key={value} value={value} size="sm">{names[value]}</Toggle>)}
          </ToggleGroup>
        </div>
      ))}
      {full && <Button variant="secondary" size="sm" onClick={() => setTheme(defaultPreviewTheme)}>Reset theme</Button>}
    </div>
  );
}
