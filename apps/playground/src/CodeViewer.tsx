import { Highlight, themes } from "prism-react-renderer";
import { useTheme } from "./site";

/** Render the exact source text, including empty lines, with accessible plain-text tokens. */
export default function CodeViewer({ code, title, language = "tsx" }: { code: string; title: string; language?: string }) {
  const [{ mode }] = useTheme();
  return <Highlight theme={mode === "dark" ? themes.vsDark : themes.vsLight} code={code} language={language}>{({ tokens, getLineProps, getTokenProps }) =>
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The code block scrolls, so it must be keyboard focusable.
    <pre tabIndex={0} aria-label={title}><code>{tokens.map((line, i) =>
      <span key={i} {...getLineProps({ line })}>{line.map((token, j) => token.empty ? null : <span key={j} {...getTokenProps({ token })} />)}{i < tokens.length - 1 ? "\n" : null}</span>,
    )}</code></pre>
  }</Highlight>;
}
