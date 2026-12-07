import fs from 'node:fs';

const pairs = [
  ['node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2', 'src/fonts/inter-400.woff2'],
  ['node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2', 'src/fonts/inter-500.woff2'],
  ['node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2', 'src/fonts/inter-600.woff2'],
  ['node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 'src/fonts/jetbrains-mono-400.woff2'],
  ['node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2', 'src/fonts/jetbrains-mono-500.woff2'],
];

fs.mkdirSync('src/fonts', { recursive: true });
for (const [from, to] of pairs) {
  fs.copyFileSync(from, to);
  console.log(to, fs.statSync(to).size);
}
