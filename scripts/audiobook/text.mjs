// Shared text helpers for the audiobook scripts.
// Chapter files may have CRLF line endings or a BOM (some Scriptorium chapters do); the old
// /^---\n...\n---\n/ strip missed those and the YAML front matter was read aloud (2026-12-20).
export const normalize=t=>t.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
export const stripFrontMatter=t=>normalize(t).replace(/^---\n[\s\S]*?\n---(?:\n|$)/,'')
// True when a segment still opens with front-matter keys (e.g. an attributed JSON made by an older narr-only).
export const looksLikeFrontMatter=t=>/^(---\s*$|(kind|n|title|round|words|agent|model|fixes|humanizer_round|humanizer_result):(\s|$))/m.test(String(t).split('\n')[0].trim())
