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
} as const satisfies Record<string, string | readonly IconShape[]>;

export type IconName = keyof typeof shapes;

export function iconShapes(name: IconName): readonly IconShape[] {
  const shape = shapes[name];
  return typeof shape === 'string' ? [{ d: shape }] : shape;
}
