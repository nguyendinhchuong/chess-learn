/** Original Mộc Mây clay silhouettes, drawn on a shared 100 × 100 canvas. */
interface MocMayColors {
  white: string;
  black: string;
  frame: string;
  accent: string;
}

type Piece = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';

/** Mix palette colors directly so exported images need no CSS or color filters. */
function mix(first: string, second: string, amount: number): string {
  const channels = [1, 3, 5].map(offset => {
    const a = parseInt(first.slice(offset, offset + 2), 16);
    const b = parseInt(second.slice(offset, offset + 2), 16);
    return Math.round(a + (b - a) * amount).toString(16).padStart(2, '0');
  });
  return `#${channels.join('')}`;
}

// Every army uses exactly the same geometry; only these paint tokens change.
function pieceSvg(piece: Piece, dark: boolean, colors: MocMayColors): string {
  const body = dark ? colors.black : colors.white;
  const ink = mix(colors.frame, '#171B20', 0.4);
  const edge = dark ? mix(colors.white, colors.accent, 0.12) : ink;
  const high = mix(body, '#FFFFFF', dark ? 0.25 : 0.65);
  const low = mix(body, dark ? '#171B20' : colors.accent, dark ? 0.18 : 0.3);
  const shine = dark ? colors.white : '#FFFFFF';
  const baseLow = mix(colors.accent, colors.frame, 0.24);
  const bodyPaint = 'fill="url(#body)"';
  const line = `fill="none" stroke="${edge}" stroke-width="3.2"`;
  const highlight = `fill="none" stroke="${shine}" stroke-width="2.7" opacity="${dark ? 0.13 : 0.58}"`;
  const base = piece === 'p'
    ? '<path d="M24 77C28 73 72 73 76 77C81 81 80 86 74 88C62 91 38 91 26 88C20 86 19 81 24 77Z"'
    : '<path d="M21 76C27 72 73 72 79 76C85 80 84 86 77 88C63 91 37 91 23 88C16 86 15 80 21 76Z"';
  const foot = `${base} fill="url(#base)" stroke="${ink}" stroke-width="2.8"/>`;
  let shape: string;

  switch (piece) {
    case 'p':
      shape = `<path d="M43 49C34 53 28 62 25 72C22 79 29 82 50 82C71 82 78 79 75 72C72 62 66 53 57 49Z" ${bodyPaint}/>
        <path d="M32 70C34 63 38 58 42 56" ${highlight}/>
        <circle cx="50" cy="37" r="16" ${bodyPaint}/>
        <path d="M39 32C41 27 46 25 51 26" ${highlight}/>`;
      break;
    case 'r':
      shape = `<path d="M30 44C31 58 30 64 25 73C21 80 30 82 50 82C70 82 79 80 75 73C70 64 69 58 70 44Z" ${bodyPaint}/>
        <path d="M22 39V28C22 23 25 21 30 21C35 21 38 23 38 28V31H43V27C43 22 46 20 50 20C54 20 57 22 57 27V31H62V28C62 23 65 21 70 21C75 21 78 23 78 28V39C78 47 73 49 50 49C27 49 22 47 22 39Z" ${bodyPaint}/>
        <path d="M28 37V28C28 27 29 26 31 26M34 69C37 63 37 57 37 55" ${highlight}/>`;
      break;
    case 'b':
      shape = `<path d="M39 63C30 66 23 73 23 78C23 83 77 83 77 78C77 73 70 66 61 63Z" ${bodyPaint}/>
        <path d="M50 11C55 11 58 21 65 28C73 36 78 45 75 54C72 64 63 69 50 69C37 69 28 64 25 54C22 45 27 36 35 27C43 18 45 11 50 11Z" ${bodyPaint}/>
        <path d="M64 28L43 51" fill="none" stroke="${edge}" stroke-width="4.2"/>
        <path d="M32 45C33 38 41 30 46 23" ${highlight}/>`;
      break;
    case 'n':
      shape = `<path d="M48 22C50 14 64 16 67 27C77 25 85 35 80 44C90 49 86 63 78 65C82 74 73 80 65 77L45 55Z" ${bodyPaint}/>
        <path d="M37 29C34 20 38 15 44 18C52 21 62 31 67 42C72 53 74 65 75 75C76 81 68 83 50 82C31 82 23 80 25 74C27 66 36 60 42 53C36 58 30 60 24 58C15 56 11 47 16 40C20 34 30 28 37 23Z" ${bodyPaint}/>
        <path d="M42 53C46 51 48 48 49 45" ${line}/>
        <circle cx="36" cy="36" r="2.6" fill="${dark ? mix(colors.black, '#111119', 0.65) : ink}" stroke="none"/>
        <path d="M21 43C23 39 27 36 30 34M43 24C47 26 50 30 52 34" ${highlight}/>`;
      break;
    case 'q':
      shape = `<path d="M33 59C28 65 23 72 23 78C23 84 77 84 77 78C77 72 72 65 67 59Z" ${bodyPaint}/>
        <path d="M28 61L18 40C11 39 10 31 15 28C20 25 26 30 24 35C24 37 22 39 21 40L33 47L31 33C24 30 27 21 32 21C39 20 42 29 36 33L44 45L47 28C39 25 41 14 48 13C57 11 61 24 53 28L56 45L64 33C58 29 61 20 68 21C73 21 76 30 69 33L67 47L79 40C74 37 74 30 79 28C85 25 91 33 86 38C85 39 84 40 82 40L72 61C62 63 38 63 28 61Z" ${bodyPaint}/>
        <path d="M31 55C42 56 58 56 69 55" fill="none" stroke="${shine}" stroke-width="2.2" opacity="${dark ? 0.09 : 0.42}"/>
        <path d="M47 19C48 17 51 17 52 20" ${highlight}/>`;
      break;
    case 'k':
      shape = `<path d="M46 10H54C56 10 57 12 57 14V20H63C66 20 67 22 67 25C67 28 66 30 63 30H57V39H43V30H37C34 30 33 28 33 25C33 22 34 20 37 20H43V14C43 12 44 10 46 10Z" ${bodyPaint}/>
        <path d="M50 35C31 35 22 38 22 47C22 54 28 58 34 60C36 64 33 68 29 72C25 76 22 81 29 82C42 85 58 85 71 82C78 81 75 76 71 72C67 68 64 64 66 60C72 58 78 54 78 47C78 38 69 35 50 35Z" ${bodyPaint}/>
        <path d="M47 16V25H39M31 45C35 41 42 41 48 41" ${highlight}/>`;
      break;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" data-family="moc-may">
    <defs>
      <radialGradient id="body" cx="35%" cy="24%" r="78%">
        <stop offset="0" stop-color="${high}"/>
        <stop offset="0.54" stop-color="${body}"/>
        <stop offset="1" stop-color="${low}"/>
      </radialGradient>
      <linearGradient id="base" x1="0" y1="0" x2="0.15" y2="1">
        <stop offset="0" stop-color="${mix(colors.accent, colors.white, 0.3)}"/>
        <stop offset="0.55" stop-color="${colors.accent}"/>
        <stop offset="1" stop-color="${baseLow}"/>
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="88" rx="32" ry="4" fill="${ink}" opacity="0.16"/>
    <g stroke-linecap="round" stroke-linejoin="round">
      ${foot}
      <g stroke="${edge}" stroke-width="2.8">${shape}</g>
    </g>
  </svg>`.replace(/>\s+</g, '><').trim();
}

export function createMocMayPieces(colors: MocMayColors): Record<string, string> {
  const pieces: Record<string, string> = {};
  for (const army of ['w', 'b']) {
    for (const piece of ['p', 'n', 'b', 'r', 'q', 'k'] as const) {
      // encodeURIComponent also escapes #, making these safe inside CSS url("...").
      pieces[`${army}${piece}`] = `data:image/svg+xml,${encodeURIComponent(pieceSvg(piece, army === 'b', colors))}`;
    }
  }
  return pieces;
}
