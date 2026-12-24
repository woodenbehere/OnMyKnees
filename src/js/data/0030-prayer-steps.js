/* The eight parts of the morning prayers and their icons */
/* One icon for each part of the morning prayers, in order. */
const PR_ICONS = {
  /* Sign of the Cross, open book, Our Father, rose, Glory Be and the three hearts are the same drawings as Rose Garden of Mary */
  cross: `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  book: `<path class="hp-o" d="M0,-12 C-6,-17 -16,-18 -23,-15 V15 C-16,12 -6,13 0,18Z"/><path class="hp-o" d="M0,-12 C6,-17 16,-18 23,-15 V15 C16,12 6,13 0,18Z"/><path class="hp-c" d="M-17,-6 C-12,-8 -7,-8 -4,-6 M-17,1 C-12,-1 -7,-1 -4,1 M4,-6 C7,-8 12,-8 17,-6 M4,1 C7,-1 12,-1 17,1"/>`,
  rings: `<path class="hp-o" fill-rule="evenodd" d="M-8,-16 a13,13 0 1,1 0,26 a13,13 0 1,1 0,-26z M-8,-10 a7,7 0 1,0 0,14 a7,7 0 1,0 0,-14z"/><path class="hp-o" fill-rule="evenodd" d="M8,-10 a13,13 0 1,1 0,26 a13,13 0 1,1 0,-26z M8,-4 a7,7 0 1,0 0,14 a7,7 0 1,0 0,-14z"/><path class="hp-i" d="M8,-12 l-4,-5 l4,-5 l4,5z"/>`,
  heart: `<path class="hp-o" d="M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z"/><path class="hp-i" transform="translate(0,2) scale(.45)" d="M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z"/>`,
  hands: `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  rose: (() => {
    let o = '',
      n = '';
    for (let k = 0; k < 5; k++)
      o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
    for (let k = 0; k < 5; k++)
      n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
    return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
  })(),
  trinity: `<path class="hp-o" d="M-4,-23 h8 v10 h11 v8 h-11 v28 h-8 v-28 h-11 v-8 h11z"/>`,
  family: [
    [0, -11],
    [-12, 9],
    [12, 9],
  ]
    .map(
      ([x, y]) =>
        `<path class="hp-o" vector-effect="non-scaling-stroke" transform="translate(${x},${y}) scale(.6)" d="M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z"/>`
    )
    .join(''),
};
const PR_STEPS = [
  { id: 'sign', icon: 'cross', title: 'Sign of the Cross' },
  { id: 'scrip', icon: 'book', title: 'Today’s Scripture' },
  { id: 'marriage', icon: 'rings', title: 'Prayer for My Marriage' },
  { id: 'resol', icon: 'heart', title: 'Today I Will…' },
  { id: 'father', icon: 'hands', title: 'Our Father' },
  { id: 'hail', icon: 'rose', title: 'Hail Mary' },
  { id: 'glory', icon: 'trinity', title: 'Glory Be' },
  { id: 'closing', icon: 'family', title: 'Closing' },
];
const PR_N = PR_STEPS.length;
