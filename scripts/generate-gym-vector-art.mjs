import { mkdir, writeFile } from "node:fs/promises";

const output = new URL("../public/images/", import.meta.url);
const frame = (name, windows, equipment) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-labelledby="title desc">
<title id="title">DC Gym — ${name}</title><desc id="desc">Ilustración vectorial del interior de DC Gym Andahuaylas, con máquinas y zonas de entrenamiento.</desc>
<defs>
  <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#f1f0ec"/><stop offset=".63" stop-color="#c9cbd0"/><stop offset="1" stop-color="#777c85"/></linearGradient>
  <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#3a414b"/><stop offset="1" stop-color="#10151b"/></linearGradient>
  <linearGradient id="glass" x2="0" y2="1"><stop stop-color="#d7edf1"/><stop offset=".55" stop-color="#8fbdc9"/><stop offset="1" stop-color="#526d7b"/></linearGradient>
  <linearGradient id="steel" x2="1" y2="0"><stop stop-color="#353b45"/><stop offset=".2" stop-color="#aeb4bb"/><stop offset=".48" stop-color="#565e69"/><stop offset=".78" stop-color="#d7dade"/><stop offset="1" stop-color="#343a44"/></linearGradient>
  <linearGradient id="pad" x2="0" y2="1"><stop stop-color="#343944"/><stop offset="1" stop-color="#11151c"/></linearGradient>
  <linearGradient id="accent" x2="1" y2="1"><stop stop-color="#b9ff35"/><stop offset="1" stop-color="#00c83d"/></linearGradient>
  <radialGradient id="light"><stop stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <filter id="shadow" x="-.4" y="-.4" width="1.8" height="1.8"><feGaussianBlur stdDeviation="10"/></filter>
  <pattern id="rubber" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r="1.2" fill="#aeb2b7" opacity=".14"/><circle cx="16" cy="17" r="1" fill="#aeb2b7" opacity=".12"/></pattern>
</defs>
<rect width="1200" height="900" fill="#151b24"/><path d="M0 0h1200v570H0z" fill="url(#wall)"/><path d="M0 0h1200v68H0z" fill="#e7e6e1"/>
<path d="M0 540 1200 480v420H0z" fill="url(#floor)"/><path d="M0 540 1200 480v420H0z" fill="url(#rubber)"/>
<path d="M0 528 1200 470" stroke="#555d67" stroke-width="13"/><path d="M0 547 1200 489" stroke="#262d37" stroke-width="7"/>
${windows}
<path d="M0 590 1200 542M0 700 1200 666M0 825 1200 816" stroke="#d5d9dd" stroke-opacity=".13" stroke-width="3"/>
<path d="m600 530-330 370M650 527l190 373M930 510l270 390" stroke="#d5d9dd" stroke-opacity=".1" stroke-width="3"/>
<ellipse cx="600" cy="805" rx="560" ry="80" fill="#05080d" opacity=".34" filter="url(#shadow)"/>
<g opacity=".2"><path d="M70 95h1060" stroke="#fff" stroke-width="14"/><path d="M145 20v80m330-80v80m335-80v80m265-80v80" stroke="#818791" stroke-width="7"/></g>
<g>${equipment}</g>
<rect width="1200" height="900" fill="url(#light)" opacity=".12"/>
<path d="M0 0h1200v900H0z" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>
</svg>`;

const windows = (count = 5, top = 115, bottom = 525) => {
  const width = 1200 / count;
  return `<g opacity=".92">${Array.from({ length: count }, (_, i) => {
    const x = i * width + 18;
    const w = width - 36;
    return `<rect x="${x}" y="${top}" width="${w}" height="${bottom - top}" rx="3" fill="url(#glass)" stroke="#59636d" stroke-width="11"/><path d="M${x + w * .53} ${top}v${bottom - top}M${x} ${top + (bottom - top) * .54}h${w}" stroke="#53616c" stroke-width="8"/><path d="M${x + 10} ${top + 12}h${w * .31}" stroke="#fff" stroke-opacity=".55" stroke-width="6"/>`;
  }).join("")}</g>`;
};

const legPress = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="165" cy="330" rx="184" ry="28" fill="#080b10" opacity=".48"/>
  <path d="M34 300 105 65h25l-48 235m150 0L149 65h-24l49 235" fill="none" stroke="url(#steel)" stroke-width="18"/>
  <path d="m92 185 114-30 33 104-114 30z" fill="url(#pad)" stroke="#070a0f" stroke-width="12"/>
  <path d="m116 154 101-28 14 43-102 29z" fill="url(#pad)" stroke="#090c12" stroke-width="10"/>
  <path d="M112 159 201 135" stroke="url(#accent)" stroke-width="10"/>
  <path d="M46 270h192M95 65h75" stroke="url(#steel)" stroke-width="13"/>
  <path d="M69 85 35 115m136-30 33 30" stroke="#202631" stroke-width="14"/>
  <path d="M42 234h37m135-40h36" stroke="#121720" stroke-width="12"/>
  <path d="M62 300v33m158-33v33" stroke="#6b737d" stroke-width="15"/>
  <path d="M52 330h180" stroke="#141a23" stroke-width="17"/>
</g>`;

const cableMachine = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="135" cy="340" rx="145" ry="25" fill="#05080c" opacity=".48"/>
  <path d="M30 323V24h28v299m188 0V24h-28v299M38 28h201M42 74h188" fill="none" stroke="url(#steel)" stroke-width="14"/>
  <path d="M77 74h115v190H77z" fill="#202630" stroke="#10151c" stroke-width="9"/>
  <path d="M90 89h87v161H90z" fill="#343b45"/>
  <path d="M101 105h64M101 126h64M101 147h64M101 168h64M101 189h64M101 210h64M101 231h64" stroke="#10141a" stroke-width="10"/>
  <path d="M30 110h-14v85h14m216-85h14v85h-14" fill="none" stroke="#a9afb7" stroke-width="9"/>
  <path d="M51 44h170" stroke="url(#accent)" stroke-width="8"/>
  <path d="M45 324h194" stroke="#11161d" stroke-width="19"/>
  <path d="M80 285h125m-98-29v39m72-39v39" stroke="url(#steel)" stroke-width="11"/>
</g>`;

const bench = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="160" cy="185" rx="185" ry="22" fill="#05080c" opacity=".42"/>
  <path d="m66 151 72-98 34 17-58 89m72-78 64 82" fill="none" stroke="url(#steel)" stroke-width="15"/>
  <path d="m76 87 123-36 20 51-124 35z" fill="url(#pad)" stroke="#10141b" stroke-width="10"/>
  <path d="m82 84 118-34" stroke="url(#accent)" stroke-width="8"/>
  <path d="M47 155h205m-172 0v27m143-27v27" stroke="url(#steel)" stroke-width="13"/>
  <path d="M32 182h235" stroke="#171c24" stroke-width="16"/>
  <path d="m94 144 50 16m39-72 55 65" stroke="#aab0b8" stroke-width="8"/>
</g>`;

const cycle = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="115" cy="240" rx="140" ry="22" fill="#05080c" opacity=".4"/>
  <circle cx="46" cy="191" r="40" fill="#151a22" stroke="url(#steel)" stroke-width="12"/><circle cx="205" cy="191" r="40" fill="#151a22" stroke="url(#steel)" stroke-width="12"/>
  <path d="m46 191 54-94 57 94H46l55-94m51 94 31-72" fill="none" stroke="url(#accent)" stroke-width="11"/>
  <path d="M93 94h34m31 96h49m-161 11h-25m153-92 8-17m-106-2 14-25" stroke="url(#steel)" stroke-width="11"/>
  <path d="M87 84h37m62 2h32" stroke="#171c24" stroke-width="10"/>
  <path d="M99 98 76 194m60-91 55 91" stroke="url(#steel)" stroke-width="8"/>
  <rect x="108" y="142" width="29" height="36" rx="7" fill="#262d37" stroke="#0c1016" stroke-width="6"/>
  <path d="M65 232h116" stroke="#171c24" stroke-width="15"/>
</g>`;

const scenes = [
  ["Zona de fuerza", windows(5, 118, 526), `${legPress(710, 390, 1.35)}${cableMachine(450, 295, 1.04)}${bench(105, 625, 1.18)}<path d="M875 535h190v22H875z" fill="#252c36"/><path d="M900 525v110m44-110v110m44-110v110m44-110v110" stroke="url(#steel)" stroke-width="9"/>`],
  ["Área funcional", windows(4, 125, 500), `<path d="M0 525h1200v375H0z" fill="#435849"/><path d="M0 525h1200v375H0z" fill="url(#rubber)"/>${bench(25, 615, 1.25)}${legPress(760, 400, 1.2)}<path d="M460 560h175v18H460zm15 18v135m145-135v135" fill="#1a2029" stroke="url(#steel)" stroke-width="12"/><circle cx="502" cy="552" r="14" fill="#c4c8ce"/><circle cx="595" cy="552" r="14" fill="#c4c8ce"/><path d="M450 730h205" stroke="#111820" stroke-width="16"/>`],
  ["Máquinas de entrenamiento", windows(6, 130, 535), `${cableMachine(105, 310, 1.25)}${legPress(430, 365, 1.02)}${cableMachine(790, 290, 1.2)}<path d="M40 690h1120" stroke="#b6bdc5" stroke-opacity=".18" stroke-width="5"/>`],
  ["Zona de poleas", windows(6, 116, 520), `${cableMachine(80, 300, 1.38)}${cableMachine(475, 270, 1.48)}${bench(825, 620, 1.04)}<path d="M894 635h235m-220 0v120m200-120v120" fill="none" stroke="url(#steel)" stroke-width="14"/>`],
  ["Zona de cardio", windows(5, 112, 565), `${cycle(65, 590, 1.14)}${cycle(350, 555, 1.35)}${cycle(700, 590, 1.2)}<path d="M900 680h215l-22 112H925z" fill="url(#pad)" stroke="url(#steel)" stroke-width="12"/><path d="m932 680 23-116h132l28 116" fill="none" stroke="url(#steel)" stroke-width="14"/><path d="M950 576h143" stroke="url(#accent)" stroke-width="8"/>`],
];

await mkdir(output, { recursive: true });
await Promise.all(scenes.map(([name, view, equipment], index) =>
  writeFile(new URL(`dc-gym-${String(index + 1).padStart(2, "0")}.svg`, output), frame(name, view, equipment), "utf8"),
));
console.log(`Generated ${scenes.length} vector illustrations in ${output.pathname}`);
