/** The approved line icons, drawn on a 24 by 24 grid. */
export interface IconShape {
  readonly d: string;
  readonly solid?: boolean;
  readonly dashed?: boolean;
}

const circle = (x: number, y: number, r: number): string =>
  `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;

const box = (x: number, y: number, w: number, h: number, r: number): string =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}` +
  `h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;

const shapes = {
  'arrow-right': 'M5 12h14m-5-5 5 5-5 5',
  'arrow-down': 'M12 5v14m-5-5 5 5 5-5',
  'chevron-down': 'm6 9 6 6 6-6',
  check: 'm5 12 5 5 9-10',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  pause: 'M9 6v12M15 6v12',
  play: [{ d: 'M8 5.5v13l11-6.5z', solid: true }],
  globe:
    circle(12, 12, 9) +
    'M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  star: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  shield: 'M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6zM9 12l2 2 4-4',
  headset:
    'M4 13v-1a8 8 0 0 1 16 0v1' +
    box(2.5, 13, 4, 6, 1.5) +
    box(17.5, 13, 4, 6, 1.5) +
    'M20 19c0 1.5-1.5 2.5-4 2.5h-2',
  story: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5',
  video: circle(12, 12, 9) + 'M10 8.5l5 3.5-5 3.5z',
  document: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  cart:
    'M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2' +
    circle(10, 20, 1.3) +
    circle(17, 20, 1.3),
  grid:
    box(3, 3, 7.5, 7.5, 1.5) +
    box(13.5, 3, 7.5, 7.5, 1.5) +
    box(3, 13.5, 7.5, 7.5, 1.5) +
    box(13.5, 13.5, 7.5, 7.5, 1.5),
  route: circle(5, 6, 2) + circle(19, 18, 2) + 'M7 6h7a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h7',
  plug: 'M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5',
  office: 'M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M15 11h.01',
  handshake:
    'M11 17l2 2a1.4 1.4 0 0 0 2-2l-3-3M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a4 4 0 0 1 4.9-.6L21 8M3 8l2.5-2.5a4 4 0 0 1 4.6-.8M3 12l6 6',
  growth: 'M3 17l6-6 4 4 8-8M14 7h7v7',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
  phone:
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  mail: box(3, 5, 18, 14, 2) + 'M3 7l9 6 9-6',
  clock: circle(12, 12, 9) + 'M12 7v5l3 2',
  venues: 'M3 21h18M5 21V10l7-5 7 5v11M10 21v-6h4v6',
  events: 'M5 21V4M5 4h12l-2.5 4L17 12H5',
  tickets: [
    { d: 'M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z' },
    { d: 'M14 7v10', dashed: true },
  ],
  permits: 'M7 3h7l5 5v13H7zM14 3v5h5M10 14l2 2 4-4',
  schools: 'M3 10l9-5 9 5-9 5zM7 12.2V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-3.8',
  iconic: 'M3 9a9 3.5 0 1 1 18 0a9 3.5 0 1 1-18 0zM3 9v6c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V9',
  waste: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  cemetery: 'M6 21V10a6 6 0 0 1 12 0v11M3 21h18M12 8v6M9.5 10.5h5',
  appts: box(4, 5, 16, 15, 2) + 'M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4',
  plus: 'M12 5v14M5 12h14',
  tick: 'm5 12.5 4.5 4.5L19 7.5',
  target: circle(12, 12, 8) + circle(12, 12, 3),
  linkedin: 'M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-4.6c0-1.8 1.1-3 2.7-3s2.3 1.1 2.3 3v4.6M10.5 9.5v8',
  guide: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  path: circle(6, 18, 2) + circle(18, 6, 2) + 'M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6',
  calendar: box(4, 5, 16, 16, 2) + 'M8 3v4M16 3v4M4 10h16',
  settings:
    circle(12, 12, 3) +
    'M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1',
  transfer: 'M4 7h13l-3-3M20 17H7l3 3',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  training: 'm2 9 10-5 10 5-10 5zM6 11v5c2 2 10 2 12 0v-5',
  launch: 'M5 19c3-1 5-3 6-6l3 3c-3 1-5 3-6 6zM14 16l6-6a5 5 0 0 0-6-6l-6 6',
  finance: box(3, 6, 18, 12, 2) + 'M3 10h18M7 15h3',
  card: box(2.5, 5, 19, 14, 2) + 'M2.5 9.5h19M6 15h4',
  people:
    circle(9, 8, 3.2) +
    'M3 20c.8-3.3 3.2-5 6-5s5.2 1.7 6 5M16 5.5a3 3 0 0 1 0 5.5M18 15c1.6.6 2.7 2.2 3 5',
  lock: box(5, 11, 14, 10, 2) + 'M8 11V8a4 4 0 0 1 8 0v3',
  windows: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  database:
    'M5 6a7 3 0 1 1 14 0a7 3 0 1 1-14 0zM5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6',
  gauge: 'M4 18a8 8 0 1 1 16 0M12 18l4-6' + circle(12, 18, 1.2),
  accessibility: circle(12, 4.5, 1.8) + 'M5 8.5c2.3.7 4.6 1 7 1s4.7-.3 7-1M12 9.5V14M9 21l3-7 3 7',
  upgrade: 'M12 19V5M6 11l6-6 6 6',
  layers: 'm12 3 9 5-9 5-9-5zM3 13l9 5 9-5',
  code: 'm8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.6-.6-2.5z',
  rosette: circle(12, 9, 6) + 'm9 14-1.5 7L12 19l4.5 2L15 14',
  book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5',
  file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h4',
  score: circle(12, 12, 9) + 'M12 12 16 8M12 3v2M3 12h2M19 12h2',
  download: 'M12 4v12m-5-5 5 5 5-5M5 20h14',
  demo: box(3, 4, 18, 13, 2) + 'M8 21h8M12 17v4M10 8.5l4 2-4 2z',
  // The eight platform capabilities.
  diary: box(4, 5, 16, 15, 2) + 'M4 10h16M8 3v4M16 3v4M8 14h3M8 17h6',
  portal: box(3, 4, 18, 14, 2) + 'M3 8h18M8 21h8M12 18v3',
  customers:
    circle(9, 8, 3.5) +
    'M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.6.8 2.6 2.6 3 5.2',
  resources:
    'M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.4 2.4-2.6-.4-.4-2.6z',
  payments: box(3, 6, 18, 13, 2) + 'M3 10h18M7 15h4',
  connector: 'M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5',
  api: 'm8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
  sparkle:
    'M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z',
} as const satisfies Record<string, string | readonly IconShape[]>;

export type IconName = keyof typeof shapes;

export function iconShapes(name: IconName): readonly IconShape[] {
  const shape = shapes[name];
  return typeof shape === 'string' ? [{ d: shape }] : shape;
}
