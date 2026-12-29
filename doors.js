// Moroccan doors, one for each guide. Every drawing shares one grid of
// 160 by 230 units with the ground at the bottom. A door stands further open
// with each finished step, and what the visitor came for waits behind it.
(() => {
  const f = n => +n.toFixed(2);
  const polar = (r, a, x = 80, y = 118) => f(x + r * Math.cos(a)) + ' ' + f(y + r * Math.sin(a));
  const star = (x, y, r, points = 8, inner = .7) => 'M' + Array.from({ length: points * 2 }, (_, i) =>
    polar(i % 2 ? r * inner : r, i * Math.PI / points - Math.PI / 2, x, y)).join('L') + 'Z';

  function lobed() {
    const lobes = 9, r = 50, from = Math.PI * 1.06, to = -Math.PI * .06, at = i => from + (to - from) * i / lobes;
    let d = 'M34 230V' + f(88 - r * Math.sin(at(0)));
    for (let i = 1; i <= lobes; i++) d += 'A' + f(r * 3.52 / lobes * .62) + ' ' + f(r * 3.52 / lobes * .62) + ' 0 0 1 ' + f(80 + r * Math.cos(at(i))) + ' ' + f(88 - r * Math.sin(at(i)));
    return d + 'L126 230Z';
  }
  const arches = {
    keel: 'M34 230V132C22 116 22 92 37 74C49 60 67 54 80 34C93 54 111 60 123 74C138 92 138 116 126 132V230Z',
    round: 'M30 230V92A50 50 0 0 1 130 92V230Z',
    horseshoe: 'M35 230V130A56 56 0 1 1 125 130V230Z',
    lobed: lobed()
  };

  const colors = {
    green: ['#0f7f5a', '#0a5c41', '#17a274'], sky: ['#58abe6', '#2f7fc0', '#8fcbf5'], navy: ['#2c3b8f', '#1c2766', '#4356b8'],
    saffron: ['#dd8d1e', '#a9620e', '#f3b04a'], teal: ['#12a19c', '#0b7370', '#35c5bd'], red: ['#d23c35', '#982420', '#ec6a5c'],
    violet: ['#6a4fd4', '#4833a0', '#8f78ef'], rose: ['#dc4f82', '#a32f5c', '#f487ad'],
    ocean: ['#1a78b4', '#0f5480', '#45a6dd'], olive: ['#74902f', '#51681c', '#9fbd53'], coral: ['#e8674a', '#ae4229', '#ff977c'], plum: ['#8a3f96', '#602a69', '#b76ac3'],
    mint: ['#25a071', '#187350', '#58cc9c'], brick: ['#b04f38', '#7d3422', '#d67c62'], indigo: ['#4355c6', '#2d3a90', '#7182ea'], honey: ['#c2951a', '#8c690e', '#e4bf47']
  };
  const brass = '#ffd06b';

  /** The two leaves of a door, drawn as one piece and cut down the middle later. */
  const leaves = {
    rosette([base, dark, light]) {
      const n = 16, petals = Array.from({ length: n }, (_, i) => {
        const a = i * 2 * Math.PI / n - Math.PI / 2, s = .13;
        return `<path fill="${i % 2 ? light : brass}" d="M${polar(13, a)}L${polar(24, a - s)}L${polar(33, a)}L${polar(24, a + s)}Z"/><path fill="${dark}" d="M${polar(29, a + Math.PI / n)}L${polar(35, a + Math.PI / n - .07)}L${polar(40, a + Math.PI / n)}L${polar(35, a + Math.PI / n + .07)}Z"/>`;
      }).join('');
      return `<circle cx="80" cy="118" r="43" fill="${base}" stroke="${brass}" stroke-width="2"/>${petals}<path d="${star(80, 118, 12)}" fill="${brass}"/>
        ${[34, 92].map(x => `<rect x="${x}" y="172" width="34" height="46" rx="3" fill="${dark}"/><path d="${star(x + 17, 195, 13)}" fill="${light}"/><path d="${star(x + 17, 195, 6)}" fill="${brass}"/>`).join('')}`;
    },
    studs([, dark, light]) {
      let out = '';
      for (const y of [84, 134, 184]) out += `<rect x="20" y="${y}" width="120" height="9" fill="${dark}"/>`;
      for (let y = 66; y < 226; y += 12.5) for (let x = 32; x < 134; x += 12) if (Math.abs(x - 80) > 4) out += `<circle cx="${x}" cy="${f(y)}" r="2.1" fill="${brass}"/>`;
      return out + `<path stroke="${light}" stroke-width="2" d="M80 30V230"/>`;
    },
    panels([, dark, light]) {
      return [36, 88].map(x => `<path fill="${dark}" d="M${x} 122V92a18 18 0 0 1 36 0v30Z"/><path d="${star(x + 18, 101, 12)}" fill="${light}"/><rect x="${x}" y="130" width="36" height="42" rx="3" fill="${dark}"/><path d="M${x + 18} 136 ${x + 31} 151 ${x + 18} 166 ${x + 5} 151Z" fill="${light}"/><rect x="${x}" y="180" width="36" height="38" rx="3" fill="${dark}"/><path d="${star(x + 18, 199, 12)}" fill="${light}"/>`).join('');
    },
    lattice([, dark, light]) {
      let lines = '';
      for (let i = -240; i < 260; i += 17) lines += `M${i} 0l230 230M${i + 170} 0l-230 230`;
      let nails = '';
      for (let y = 51; y < 226; y += 17) for (let x = 29; x < 140; x += 17) nails += `<circle cx="${x}" cy="${y}" r="1.7" fill="${brass}"/>`;
      return `<path d="${lines}" stroke="${dark}" stroke-width="4"/><path d="${lines}" stroke="${light}" stroke-width="1.2"/>${nails}`;
    },
    planks([, dark, light]) {
      let out = `<path stroke="${dark}" stroke-width="2.4" d="${[42, 54.5, 67, 93, 105.5, 118].map(x => `M${x} 30V230`).join('')}"/>`;
      for (const y of [96, 188]) out += `<path fill="${brass}" d="M22 ${y}h38q10 0 12 4-2 4-12 4H22ZM138 ${y}h-38q-10 0-12 4 2 4 12 4h38Z"/>`;
      for (let y = 118; y < 180; y += 14) for (const x of [36, 48.5, 61, 99, 111.5, 124]) out += `<path d="${star(x, y, 3.4, 4, .45)}" fill="${light}"/>`;
      return out;
    },
    // Fish-scale zellige, row over row, under a studded band.
    scales([, dark, light]) {
      let out = '';
      for (let row = 0; row < 11; row++) for (let i = 0; i < 9; i++) {
        const x = 16 + i * 16 + row % 2 * 8, y = 222 - row * 13;
        out = `<path d="M${x - 8} ${y}v-6a8 8 0 0 1 16 0v6q0 7-8 9-8-2-8-9Z" fill="${(row + i) % 3 === 1 ? light : dark}" stroke="${brass}" stroke-width=".7"/>` + out;
      }
      for (let x = 32; x < 134; x += 12) if (Math.abs(x - 80) > 4) out += `<circle cx="${x}" cy="76" r="2.1" fill="${brass}"/>`;
      return out;
    },
    // A half sun over plain panels, as on the doors of the kasbahs.
    sun([, dark, light]) {
      const rays = Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i + .5) * Math.PI / 9; return `<path fill="${i % 2 ? light : brass}" d="M80 128L${polar(50, a - .13, 80, 128)}L${polar(56, a, 80, 128)}L${polar(50, a + .13, 80, 128)}Z"/>`; }).join('');
      return `${rays}<circle cx="80" cy="128" r="15" fill="${dark}" stroke="${brass}" stroke-width="2"/><path d="M20 128h120" stroke="${brass}" stroke-width="2.4"/>${[34, 92].map(x => `<rect x="${x}" y="138" width="34" height="32" rx="3" fill="${dark}"/><path d="${star(x + 17, 154, 11, 4, .5)}" fill="${light}"/><rect x="${x}" y="178" width="34" height="40" rx="3" fill="${dark}"/><path d="${star(x + 17, 198, 13, 4, .5)}" fill="${light}"/>`).join('')}`;
    }
  };
  const knocker = `<g fill="none" stroke="${brass}" stroke-width="2.6"><circle cx="69" cy="146" r="6.5"/><circle cx="91" cy="146" r="6.5"/></g><g fill="${brass}"><circle cx="69" cy="138.5" r="2.9"/><circle cx="91" cy="138.5" r="2.9"/></g>`;

  /** What waits behind each door. */
  const things = {
    passport: `<g transform="rotate(9 96 165)"><rect x="70" y="112" width="44" height="82" rx="4" fill="#fff"/><path d="M76 124h26M76 132h18M76 180h30" stroke="#b9c8e6" stroke-width="3" stroke-linecap="round"/></g><g transform="rotate(-5 78 170)"><rect x="46" y="118" width="64" height="88" rx="6" fill="#0b5d42"/><rect x="50" y="118" width="60" height="88" rx="6" fill="#118259"/><path d="${star(80, 154, 17)}" fill="${brass}"/><path d="${star(80, 154, 8)}" fill="#118259"/><path d="M64 184h32M70 192h20M66 128h28" stroke="${brass}" stroke-width="3" stroke-linecap="round"/></g>`,
    naissance: `<g transform="rotate(-4 80 165)"><path d="M46 112h50l18 18v78H46Z" fill="#fff"/><path d="M96 112v18h18Z" fill="#c9d8f2"/><path d="M55 128h28M55 138h20M55 186h26M55 194h18" stroke="#b9c8e6" stroke-width="3" stroke-linecap="round"/><g fill="#f0739b"><path d="M66 150c5 0 6 5 5 9-1 5 1 8-3 9s-8-3-7-9 1-9 5-9ZM85 153c5 0 6 5 5 9-1 5 1 8-3 9s-8-3-7-9 1-9 5-9Z"/><circle cx="60" cy="147" r="2"/><circle cx="64.5" cy="145" r="2.2"/><circle cx="69.5" cy="145.5" r="2.2"/><circle cx="79" cy="150" r="2"/><circle cx="83.5" cy="148" r="2.2"/><circle cx="88.5" cy="148.5" r="2.2"/></g><circle cx="99" cy="190" r="10.5" fill="none" stroke="#2b61d1" stroke-width="2.6"/><path d="${star(99, 190, 6)}" fill="#2b61d1"/></g>`,
    casier: `<g stroke="#8a5a0c" fill="none" stroke-width="2"><path d="M54 128 42 164h24ZM106 128l-12 36h24Z"/></g><path d="M77 112h6v88h-6Z" fill="#c98a1b"/><path d="M50 122h60v6H50Z" fill="#e3a72f"/><circle cx="80" cy="112" r="7" fill="${brass}"/><path d="M40 164h28q-2 12-14 12t-14-12ZM92 164h28q-2 12-14 12t-14-12Z" fill="#e3a72f"/><path d="M58 206q2-10 22-10t22 10Z" fill="#c98a1b"/>`,
    concours: `<g transform="rotate(-8 74 140)"><rect x="52" y="110" width="44" height="58" rx="3" fill="#fff"/><path d="M59 121h28M59 130h22" stroke="#b9c8e6" stroke-width="3" stroke-linecap="round"/></g><path d="M68 148v-7q0-6 6-6h14q6 0 6 6v7" fill="none" stroke="#5a2a10" stroke-width="5"/><rect x="42" y="146" width="78" height="58" rx="7" fill="#a24a1c"/><path d="M42 168q39 16 78 0v-15q0-7-7-7H49q-7 0-7 7Z" fill="#c4622b"/><rect x="74" y="168" width="14" height="12" rx="3" fill="${brass}"/>`,
    formation: `<g transform="translate(80 176)"><path fill="#5f7bb0" d="${Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5; return `M${polar(20, a - .2, 0, 0)}L${polar(31, a - .13, 0, 0)}L${polar(31, a + .13, 0, 0)}L${polar(20, a + .2, 0, 0)}Z`; }).join('')}"/><circle r="24" fill="#5f7bb0"/><circle r="10" fill="#ffe2a0"/></g><path d="M58 138v16q22 12 44 0v-16Z" fill="#1c2766"/><path d="M80 112 122 132 80 152 38 132Z" fill="#2c3b8f"/><path d="M116 134v20" stroke="${brass}" stroke-width="3"/><path d="M116 152l5 14h-10Z" fill="${brass}"/>`,
    train: `<path d="M34 214h92" stroke="#7d4a12" stroke-width="5"/><path d="M50 206q-8-40 6-76 6-16 24-16t24 16q14 36 6 76Z" fill="#fff"/><path d="M58 140q4-18 22-18t22 18l3 18q-25 8-50 0Z" fill="#17305f"/><path d="M50 178q30 14 60 0l1 14q-31 14-62 0Z" fill="#d23c35"/><path d="M50 192q30 14 60 0v14H50Z" fill="#118259"/><circle cx="60" cy="172" r="4" fill="${brass}"/><circle cx="100" cy="172" r="4" fill="${brass}"/>`,
    chikaya: `<path d="M40 116h66q10 0 10 10v34q0 10-10 10H70l-18 16v-16H40q-6 0-6-8v-38q0-8 6-8Z" fill="#fff"/><path d="M46 132h54M46 144h54M46 156h30" stroke="#8f78ef" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-12 100 190)"><path d="M84 184l26-12v32l-26-10Z" fill="#dc4f82"/><rect x="74" y="182" width="14" height="13" rx="4" fill="#a32f5c"/><path d="M80 194h7l3 14h-7Z" fill="#a32f5c"/><path d="M116 180v14" stroke="${brass}" stroke-width="4" stroke-linecap="round"/></g>`,
    consulat: `<circle cx="80" cy="162" r="37" fill="#3d8ee0"/><path fill="#5cc58a" d="M58 134q14-10 24-4 0 9-9 11-2 9-11 9-10 6-9-3 0-9 5-13ZM92 148q14-6 22 4 2 14-8 24-10 2-12-9-8-10-2-19ZM64 168q12 0 14 10-2 12-10 14-12-12-4-24Z"/><path d="M47 176q34 16 68-6" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M96 116l22-10-8 22-6-7Z" fill="#dc4f82"/><path d="M57 206h46" stroke="#a9620e" stroke-width="5" stroke-linecap="round"/><path d="M80 199v7" stroke="#a9620e" stroke-width="5"/>`,
    cnie: `<g transform="translate(80 160) rotate(-7) scale(.86) translate(-80 -156)"><rect x="36" y="124" width="88" height="60" rx="7" fill="#0f5480"/><rect x="36" y="120" width="88" height="60" rx="7" fill="#fff"/><path d="M36 127q0-7 7-7h74q7 0 7 7v7H36Z" fill="#118259"/><path d="${star(48, 127, 4.6, 5, .45)}" fill="${brass}"/><rect x="43" y="141" width="25" height="31" rx="3" fill="#cfe2f5"/><circle cx="55.5" cy="151" r="5.5" fill="#1a78b4"/><path d="M45 172q1-13 10.5-13T66 172Z" fill="#1a78b4"/><path d="M76 145h38M76 153h26" stroke="#b9c8e6" stroke-width="3" stroke-linecap="round"/><rect x="96" y="160" width="19" height="13" rx="3" fill="${brass}"/><path d="M96 166.5h19M105.5 160v13" stroke="#a9620e" stroke-width="1.2"/></g><path d="M66 200q14 8 28 0" fill="none" stroke="#a9620e" stroke-width="4" stroke-linecap="round"/>`,
    permis: `<circle cx="80" cy="158" r="34" fill="none" stroke="#33421a" stroke-width="9"/><path d="M80 158V190M80 158 50 146M80 158l30-12" stroke="#33421a" stroke-width="8"/><circle cx="80" cy="158" r="11" fill="#51681c"/><path d="${star(80, 158, 6)}" fill="${brass}"/><g transform="translate(-8 0) rotate(9 100 196)"><rect x="74" y="178" width="50" height="32" rx="5" fill="#fff"/><path d="M74 183q0-5 5-5h40q5 0 5 5v4H74Z" fill="#dc4f82"/><rect x="79" y="191" width="12" height="14" rx="2" fill="#f7c6d8"/><path d="M96 193h22M96 200h14" stroke="#b9c8e6" stroke-width="2.6" stroke-linecap="round"/></g>`,
    vignette: `<path d="M38 206v-26q0-7 6-9l8-20q3-8 12-8h32q9 0 12 8l8 20q6 2 6 9v26q0 3-3 3h-10q-3 0-3-3v-5H54v5q0 3-3 3H41q-3 0-3-3Z" fill="#d23c35"/><path d="m56 169 6-15q1-3 5-3h26q4 0 5 3l6 15Z" fill="#cfe2f5"/><circle cx="50" cy="183" r="5.5" fill="#fff3c9"/><circle cx="110" cy="183" r="5.5" fill="#fff3c9"/><path d="M66 184h28" stroke="#982420" stroke-width="4" stroke-linecap="round"/><g transform="translate(103 128)"><path d="${star(0, 0, 21, 12, .86)}" fill="#118259"/><path d="m-9 0 6 7 12-13" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    autoentrepreneur: `<path d="M44 150h72v56H44Z" fill="#fff"/><rect x="52" y="164" width="22" height="42" rx="2" fill="#602a69"/><rect x="82" y="164" width="28" height="22" rx="2" fill="#cfe2f5"/><path d="M88 186v-7q0-4 4-4t4 4v7ZM99 186v-10h7v10Z" fill="#dd8d1e"/><path d="M38 128h84l6 20q0 8-8 8t-9-8q0 8-8.5 8t-8.5-8q0 8-8.5 8T77 148q0 8-8.5 8t-8.5-8q0 8-9 8-10 0-12-8 0-2 1-4Z" fill="#fff"/><path d="M46 128h12l-1 20q0 8-9 8t-10-8ZM70 128h10v20q0 8-8.5 8T63 148ZM92 128h10l5 20q0 8-7 8t-7-8ZM114 128h8l6 20q0 8-8 8l-1-8Z" fill="#b76ac3"/><path d="M38 128h84" stroke="#602a69" stroke-width="5" stroke-linecap="round"/><path d="M40 206h80" stroke="#7d3f0c" stroke-width="5" stroke-linecap="round"/>`,
    aides: `<path d="M80 108v84q0 12 11 12t11-11" fill="none" stroke="#7d3f0c" stroke-width="4.5" stroke-linecap="round"/><path d="M34 152a46 42 0 0 1 92 0q-7-8-15-8t-15 8q-8-8-16-8t-16 8q-7-8-15-8t-15 8Z" fill="#25a071"/><path d="M64 152q-3-30 16-42 19 12 16 42-8-8-16-8t-16 8Z" fill="#58cc9c"/><g><circle cx="52" cy="176" r="7" fill="#a24a1c"/><path d="M40 206q0-20 12-20t12 20Z" fill="#2c3b8f"/><circle cx="110" cy="180" r="6" fill="#a24a1c"/><path d="M100 206q0-17 10-17t10 17Z" fill="#dc4f82"/></g>`,
    logement: `<path d="M50 150h60v56H50Z" fill="#fff"/><path d="M42 154 80 118l38 36Z" fill="#b04f38"/><path d="M98 122h9v17l-9-8Z" fill="#7d3422"/><path d="M71 206v-24a9 9 0 0 1 18 0v24Z" fill="#7d3422"/><rect x="56" y="162" width="11" height="12" rx="1.5" fill="#8fcbf5"/><rect x="93" y="162" width="11" height="12" rx="1.5" fill="#8fcbf5"/><g transform="translate(-20 4) rotate(-28 112 192)" fill="none" stroke="#dd8d1e" stroke-width="5"><circle cx="100" cy="194" r="8"/><path d="M108 194h26M126 194v8M133 194v7" stroke-linecap="round"/></g>`,
    bourse: `<g stroke-linejoin="round"><path d="M42 188h72v16H42q-5 0-5-8t5-8Z" fill="#d23c35"/><path d="M44 192h70v8H44q-3 0-3-4t3-4Z" fill="#fff"/><path d="M48 170h68v16H48q-5 0-5-8t5-8Z" fill="#118259"/><path d="M50 174h66v8H50q-3 0-3-4t3-4Z" fill="#fff"/><path d="M44 152h66v16H44q-5 0-5-8t5-8Z" fill="#4355c6"/><path d="M46 156h64v8H46q-3 0-3-4t3-4Z" fill="#fff"/></g><g><ellipse cx="78" cy="148" rx="17" ry="5" fill="#a9620e"/><ellipse cx="78" cy="144" rx="17" ry="5" fill="${brass}"/><ellipse cx="78" cy="139" rx="17" ry="5" fill="#a9620e"/><ellipse cx="78" cy="135" rx="17" ry="5" fill="${brass}"/><ellipse cx="82" cy="130" rx="17" ry="5" fill="#a9620e"/><ellipse cx="82" cy="126" rx="17" ry="5" fill="${brass}"/><path d="${star(82, 126, 3.6, 5, .45)}" fill="#a9620e"/></g>`,
    postbac: `<path d="M77 112h6v96h-6Z" fill="#7d3f0c"/><path d="M50 124h50l12 11-12 11H50Z" fill="#118259"/><path d="M110 152H62l-12 10 12 10h48Z" fill="#4355c6"/><path d="M52 178h44l11 9-11 9H52Z" fill="#d23c35"/><path d="M60 135h28M72 162h28M62 187h24" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/><path d="M80 96 106 108 80 120 54 108Z" fill="#2c3b8f"/><path d="M102 110v13" stroke="${brass}" stroke-width="2.6"/><circle cx="102" cy="125" r="3.4" fill="${brass}"/><path d="M62 208h36" stroke="#7d3f0c" stroke-width="5" stroke-linecap="round"/>`
  };

  const looks = {
    mineur: { arch: 'round', color: 'mint', leaf: 'studs', frame: 'tiles', emblem: 'users-round' },
    cpge: { arch: 'horseshoe', color: 'saffron', leaf: 'rosette', frame: 'band', emblem: 'school' },
    baclibre: { arch: 'lobed', color: 'ocean', leaf: 'lattice', frame: 'tiles', emblem: 'file-pen-line' },
    jawaz: { arch: 'keel', color: 'olive', leaf: 'panels', frame: 'band', emblem: 'car' },
    cadastre: { arch: 'round', color: 'green', leaf: 'scales', frame: 'tiles', emblem: 'map-pinned' },
    mohafadati: { arch: 'horseshoe', color: 'honey', leaf: 'planks', frame: 'band', emblem: 'bell-plus' },

    telecom: { arch: 'horseshoe', color: 'ocean', leaf: 'sun', frame: 'tiles', emblem: 'phone' },
    portabilite: { arch: 'lobed', color: 'honey', leaf: 'scales', frame: 'band', emblem: 'arrow-left-right' },
    eblagh: { arch: 'round', color: 'brick', leaf: 'lattice', frame: 'tiles', emblem: 'shield-alert' },
    cndp: { arch: 'keel', color: 'mint', leaf: 'planks', frame: 'band', emblem: 'shield-check' },
    eid: { arch: 'lobed', color: 'navy', leaf: 'rosette', frame: 'band', emblem: 'scan-face' },
    timbre: { arch: 'horseshoe', color: 'rose', leaf: 'studs', frame: 'tiles', emblem: 'stamp' },

    opposition: { arch: 'keel', color: 'red', leaf: 'scales', frame: 'tiles', emblem: 'credit-card' },
    perte: { arch: 'round', color: 'coral', leaf: 'rosette', frame: 'band', emblem: 'id-card' },
    sim: { arch: 'lobed', color: 'indigo', leaf: 'sun', frame: 'band', emblem: 'phone' },
    mediation: { arch: 'horseshoe', color: 'sky', leaf: 'lattice', frame: 'tiles', emblem: 'landmark' },
    assurance: { arch: 'round', color: 'violet', leaf: 'planks', frame: 'tiles', emblem: 'shield-check' },
    mawiidi: { arch: 'keel', color: 'teal', leaf: 'panels', frame: 'band', emblem: 'stethoscope' },

    rnp: { arch: 'keel', color: 'ocean', leaf: 'studs', frame: 'tiles', emblem: 'fingerprint' },
    rsu: { arch: 'round', color: 'rose', leaf: 'lattice', frame: 'band', emblem: 'users-round' },
    cite: { arch: 'horseshoe', color: 'teal', leaf: 'sun', frame: 'tiles', emblem: 'building-2' },
    restaurant: { arch: 'lobed', color: 'brick', leaf: 'rosette', frame: 'band', emblem: 'meal' },
    massar: { arch: 'round', color: 'indigo', leaf: 'panels', frame: 'tiles', emblem: 'school' },
    mutation: { arch: 'keel', color: 'honey', leaf: 'planks', frame: 'tiles', emblem: 'car' },
    infractions: { arch: 'horseshoe', color: 'red', leaf: 'scales', frame: 'band', emblem: 'gauge' },
    autoroute: { arch: 'lobed', color: 'green', leaf: 'panels', frame: 'tiles', emblem: 'route' },
    vol: { arch: 'round', color: 'sky', leaf: 'rosette', frame: 'band', emblem: 'plane' },
    apostille: { arch: 'horseshoe', color: 'plum', leaf: 'planks', frame: 'tiles', emblem: 'stamp' },
    nationalite: { arch: 'keel', color: 'coral', leaf: 'lattice', frame: 'band', emblem: 'file-badge' },
    mahakim: { arch: 'round', color: 'navy', leaf: 'sun', frame: 'tiles', emblem: 'landmark' },
    propriete: { arch: 'lobed', color: 'saffron', leaf: 'scales', frame: 'band', emblem: 'key-round' },
    consommateur: { arch: 'horseshoe', color: 'mint', leaf: 'panels', frame: 'band', emblem: 'messages-square' },
    entreprise: { arch: 'keel', color: 'violet', leaf: 'sun', frame: 'tiles', emblem: 'file-search' },
    nom: { arch: 'lobed', color: 'olive', leaf: 'rosette', frame: 'tiles', emblem: 'signature' },
    passport: { arch: 'keel', color: 'green', leaf: 'rosette', frame: 'tiles' },
    naissance: { arch: 'round', color: 'sky', leaf: 'studs', frame: 'band' },
    casier: { arch: 'horseshoe', color: 'navy', leaf: 'studs', frame: 'tiles' },
    concours: { arch: 'horseshoe', color: 'saffron', leaf: 'panels', frame: 'band' },
    formation: { arch: 'lobed', color: 'teal', leaf: 'lattice', frame: 'tiles' },
    train: { arch: 'round', color: 'red', leaf: 'planks', frame: 'band' },
    chikaya: { arch: 'keel', color: 'violet', leaf: 'rosette', frame: 'tiles' },
    consulat: { arch: 'lobed', color: 'rose', leaf: 'panels', frame: 'band' },
    cnie: { arch: 'horseshoe', color: 'coral', leaf: 'scales', frame: 'tiles' },
    permis: { arch: 'round', color: 'olive', leaf: 'planks', frame: 'tiles' },
    vignette: { arch: 'keel', color: 'ocean', leaf: 'lattice', frame: 'band' },
    autoentrepreneur: { arch: 'lobed', color: 'plum', leaf: 'studs', frame: 'tiles' },
    aides: { arch: 'round', color: 'mint', leaf: 'sun', frame: 'band' },
    logement: { arch: 'keel', color: 'brick', leaf: 'scales', frame: 'band' },
    bourse: { arch: 'horseshoe', color: 'indigo', leaf: 'rosette', frame: 'band' },
    postbac: { arch: 'lobed', color: 'honey', leaf: 'sun', frame: 'tiles' }
  };

  let serial = 0;
  function frame({ arch, color, frame }) {
    const [base, dark, light] = colors[color], id = 'zellige' + ++serial, path = arches[arch];
    const pattern = `<pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><path fill="#fff" d="M0 0h14v14H0Z"/><path fill="${base}" d="${star(7, 7, 5.6)}"/><path fill="${brass}" d="${star(7, 7, 2.3, 4, .5)}"/><path fill="${dark}" d="M0-3 3 0 0 3-3 0ZM14-3l3 3-3 3-3-3ZM0 11l3 3-3 3-3-3ZM14 11l3 3-3 3-3-3Z"/></pattern>`;
    if (frame === 'tiles') return `<defs>${pattern}</defs><path fill="#fff" d="M5 230V14q0-4 4-4h142q4 0 4 4v216Z"/><path fill="${light}" d="M9 230V16q0-2 2-2h138q2 0 2 2v214Z"/><path fill="url(#${id})" d="M13 230V18h134v212Z"/><path d="${path}" fill="#fff" stroke="#fff" stroke-width="13"/><path d="${path}" fill="none" stroke="${dark}" stroke-width="5"/>`;
    return `<defs>${pattern}</defs><path d="${path}" fill="#fff" stroke="#fff" stroke-width="34"/><path d="${path}" fill="none" stroke="url(#${id})" stroke-width="26"/><path d="${path}" fill="none" stroke="#fff" stroke-width="9"/><path d="${path}" fill="none" stroke="${dark}" stroke-width="4"/>`;
  }
  // A ceramic medallion for each of the new services.
  function medallion({ color, emblem }) {
    const [base, dark] = colors[color];
    return `<path d="${star(80, 162, 47, 12, .86)}" fill="${dark}"/><path d="${star(80, 158, 47, 12, .86)}" fill="${base}"/><circle cx="80" cy="158" r="35" fill="#fff" stroke="${brass}" stroke-width="4"/><use href="#i-${emblem}" x="58" y="136" width="44" height="44" color="${dark}" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const room = id => `<defs><radialGradient id="lit${++serial}" cx=".5" cy=".55" r=".75"><stop stop-color="#fffbe6"/><stop offset=".45" stop-color="#ffdc85"/><stop offset="1" stop-color="#ef9a35"/></radialGradient></defs><path fill="url(#lit${serial})" d="M0 0h160v230H0Z"/><path fill="#c8701f" d="M0 230 34 204h92l34 26Z"/><path stroke="#ffdc85" stroke-width="1.5" d="M20 214h120M80 204v26M57 204l-14 26M103 204l14 26"/><ellipse cx="80" cy="209" rx="42" ry="6" fill="#7d3f0c" opacity=".35"/>${things[id] ?? medallion(looks[id])}`;

  /** Markup for one door. `open` runs from 0 to 1 and can be changed later through --open. */
  function door(id, open = 0) {
    const look = looks[id], tones = colors[look.color];
    const art = `<path fill="${tones[0]}" d="M0 0h160v230H0Z"/>${leaves[look.leaf](tones)}${knocker}`;
    const leaf = (side, x) => `<span class="leaf ${side}"><svg viewBox="${x} 0 80 230" aria-hidden="true">${art}</svg></span>`;
    return `<span class="door" data-door="${id}" style="--open:${open}" aria-hidden="true"><svg class="frame" viewBox="0 0 160 230">${frame(look)}</svg><span class="opening" style="clip-path:url(#arch-${look.arch})"><svg class="room" viewBox="0 0 160 230">${room(id)}</svg>${leaf('left', 0)}${leaf('right', 80)}</span><span class="spill"></span></span>`;
  }

  // Clip paths measured on the box they cut, so that one shape serves every size.
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" class="symbols" aria-hidden="true"><defs>${Object.entries(arches).map(([id, d]) => `<clipPath id="arch-${id}" clipPathUnits="objectBoundingBox"><path transform="scale(${1 / 160} ${1 / 230})" d="${d}"/></clipPath>`).join('')}</defs></svg>`);
  window.Doors = { door, tone: id => colors[looks[id].color] };
})();
