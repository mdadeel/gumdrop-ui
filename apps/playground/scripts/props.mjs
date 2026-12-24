// Reads prop tables out of the library's TypeScript types, so the docs cannot drift from the code.
// Output: src/generated/props.json, { "button/button": { "Button": [{ name, type, options?, defaultValue, description, own }] } }

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const libDir = path.resolve(appDir, "../../packages/react");
const entry = path.join(libDir, "src/index.ts");
const config = ts.getParsedCommandLineOfConfigFile(path.join(libDir, "tsconfig.json"), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: (d) => { throw new Error(ts.flattenDiagnosticMessageText(d.messageText, "\n")); } });
const program = ts.createProgram([entry], config.options);
const checker = program.getTypeChecker();

/** Defaults come from the parameter destructuring: `{ size = "md" }`. */
function defaultsIn(node) {
  const found = {};
  (function visit(n) {
    if (ts.isFunctionLike(n) && n.parameters[0] && ts.isObjectBindingPattern(n.parameters[0].name)) {
      for (const el of n.parameters[0].name.elements) if (el.initializer) found[(el.propertyName ?? el.name).getText()] ??= el.initializer.getText();
      return;
    }
    ts.forEachChild(n, visit);
  })(node);
  return found;
}

const result = {};
for (const exported of checker.getExportsOfModule(checker.getSymbolAtLocation(program.getSourceFile(entry)))) {
  const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
  if (!/^[A-Z]/.test(exported.name) || !symbol.valueDeclaration) continue;
  const node = symbol.valueDeclaration;
  const signature = checker.getTypeOfSymbolAtLocation(symbol, node).getCallSignatures()[0];
  const param = signature?.parameters[0];
  if (!param) continue;
  const defaults = defaultsIn(node);
  const rows = [];
  for (const prop of checker.getPropertiesOfType(checker.getTypeOfSymbolAtLocation(param, node))) {
    const file = prop.declarations?.[0]?.getSourceFile().fileName ?? "";
    const own = file.includes("packages/react/src/");
    if (!(own || file.includes("@base-ui")) || ["className", "style", "render", "ref"].includes(prop.name)) continue;
    const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, node));
    const members = type.isUnion() ? type.types : [type];
    const options = members.every((m) => m.isStringLiteral()) ? members.map((m) => m.value) : undefined;
    const declared = prop.declarations?.[0]?.type?.getText().replace(/\s+/g, " ").replace(/ \| undefined$/, "");
    rows.push({
      name: prop.name,
      type: options ? options.map((o) => `"${o}"`).join(" | ") : declared && declared.length < 90 ? declared : checker.typeToString(type),
      ...(options && { options }),
      defaultValue: defaults[prop.name] ?? prop.getJsDocTags(checker).find((t) => t.name === "default")?.text?.map((t) => t.text).join("") ?? "",
      description: ts.displayPartsToString(prop.getDocumentationComment(checker)).split(/\n\s*\n/)[0].replace(/\s+/g, " "),
      own,
    });
  }
  rows.sort((a, b) => Number(b.own) - Number(a.own));
  const module = /components\/(.+)\.tsx$/.exec(node.getSourceFile().fileName)?.[1];
  if (rows.length && module) (result[module] ??= {})[exported.name] = rows;
}

mkdirSync(path.join(appDir, "src/generated"), { recursive: true });
writeFileSync(path.join(appDir, "src/generated/props.json"), JSON.stringify(result, null, 1));
console.log(`props: documented ${Object.keys(result).length} modules`);
