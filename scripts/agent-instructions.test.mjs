import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

for (const file of ["AGENTS.md", "CLAUDE.md"]) {
  test(`${file} preserves UTF-8 and contains no unexpected control characters`, () => {
    const bytes = readFileSync(new URL(`../${file}`, import.meta.url));
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    assert.doesNotMatch(text, /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/);
    assert.doesNotMatch(text, /Ã[\u0080-\u00bf]|�/);
    if (file === "AGENTS.md") {
      assert.match(text, /pon la etiqueta `fast` en la PR/);
      assert.match(text, /La etiqueta `fast` no equivale/);
      assert.match(text, /Protocolo de finalización de proyectos/);
    } else {
      assert.match(text, /fuente canónica/);
    }
  });
}
