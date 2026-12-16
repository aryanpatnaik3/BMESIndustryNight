import { initials } from '@/lib/format';

export type PlanCompany = { table: number; name: string; slug?: string };

type Layout = {
  w: number;
  h: number;
  cols: number;
  rows: number;
  tw: number;
  th: number;
  x: (c: number) => number;
  y: (r: number) => number;
  checkin: { x: number; y: number; w: number };
  entrance: { x: number; w: number };
  loadin: { x: number; w: number };
};

// Desktop: 8 × 4 landscape room. Phone: 4 × 8 portrait room, with larger type relative to its width.
const landscape: Layout = {
  w: 640,
  h: 384,
  cols: 8,
  rows: 4,
  tw: 58,
  th: 34,
  x: (c) => 34 + c * 70 + (c >= 4 ? 24 : 0),
  y: (r) => 54 + r * 54 + (r >= 2 ? 20 : 0),
  checkin: { x: 222, y: 296, w: 196 },
  entrance: { x: 290, w: 60 },
  loadin: { x: 540, w: 60 },
};

const portrait: Layout = {
  w: 340,
  h: 484,
  cols: 4,
  rows: 8,
  tw: 62,
  th: 30,
  x: (c) => 21 + c * 72 + (c >= 2 ? 20 : 0),
  y: (r) => 48 + r * 42 + (r >= 4 ? 16 : 0),
  checkin: { x: 90, y: 398, w: 160 },
  entrance: { x: 140, w: 60 },
  loadin: { x: 262, w: 56 },
};

const FONT = 18;

type Mode =
  /** Home hero: booked tables + one open table labelled "Could be yours". */
  | { kind: 'invite' }
  /** Company page: only this company's table is emphasised. */
  | { kind: 'highlight'; table: number }
  /** Logistics: neutral plan. */
  | { kind: 'plain' };

function Plan({
  layout,
  companies,
  mode,
  openPick,
  tone,
  animate,
  showLoadIn,
  linkTables,
  className,
}: {
  layout: Layout;
  companies: PlanCompany[];
  mode: Mode;
  openPick: number;
  tone: 'dark' | 'light';
  animate: boolean;
  showLoadIn: boolean;
  linkTables: boolean;
  className: string;
}) {
  const L = layout;
  const byTable = new Map(companies.map((c) => [c.table, c]));
  const dark = tone === 'dark';
  const c = {
    wall: dark ? '#C4D1E6' : '#0E1A30',
    booked: '#185ACC',
    bookedStroke: dark ? '#C4D1E6' : 'none',
    muted: dark ? '#9FB3CB' : '#7A8CA3',
    openText: dark ? '#C4D1E6' : '#44566C',
    label: dark ? '#C4D1E6' : '#44566C',
    floor: dark ? 'rgba(255,255,255,0.03)' : '#F6F8FD',
  };
  const mid = (x: number) => x + L.tw / 2;
  const textY = (y: number) => y + L.th / 2 + 6;

  const tables = [];
  let i = 0;
  for (let r = 0; r < L.rows; r++) {
    for (let col = 0; col < L.cols; col++) {
      const n = r * L.cols + col + 1;
      const x = L.x(col);
      const y = L.y(r);
      const co = byTable.get(n);
      const delay = animate ? `${i++ * 12}ms` : undefined;

      if (mode.kind === 'invite' && n === openPick) {
        tables.push(
          <g key={n} className={animate ? 'plan-yours' : undefined}>
            <text
              x={mid(x)}
              y={y - 10}
              textAnchor="middle"
              fontSize={FONT - 1}
              fontWeight="700"
              fill={dark ? '#4CC38A' : '#0E1A30'}
            >
              Could be yours
            </text>
            <rect x={x} y={y} width={L.tw} height={L.th} rx="3" fill="#4CC38A" />
            <text
              x={mid(x)}
              y={textY(y)}
              textAnchor="middle"
              fontSize={FONT}
              fontWeight="700"
              fill="#0E1A30"
            >
              {n}
            </text>
          </g>,
        );
        continue;
      }

      if (mode.kind === 'highlight' && co && n === mode.table) {
        tables.push(
          <g key={n}>
            <rect x={x - 3} y={y - 3} width={L.tw + 6} height={L.th + 6} rx="5" fill="#4CC38A" />
            <rect x={x} y={y} width={L.tw} height={L.th} rx="3" fill="#0E1A30" />
            <text
              x={mid(x)}
              y={textY(y)}
              textAnchor="middle"
              fontSize={FONT}
              fontWeight="700"
              fill="#FFFFFF"
            >
              {n}
            </text>
          </g>,
        );
        continue;
      }

      if (co) {
        const dim = mode.kind === 'highlight';
        const body = (
          <>
            <title>{`Table ${n}: ${co.name}`}</title>
            <rect
              x={x + 0.5}
              y={y + 0.5}
              width={L.tw - 1}
              height={L.th - 1}
              rx="3"
              fill={dim ? '#DDE5F3' : c.booked}
              stroke={dim ? 'none' : c.bookedStroke}
              strokeWidth="1"
            />
            <text
              x={mid(x)}
              y={textY(y)}
              textAnchor="middle"
              fontSize={FONT}
              fontWeight="700"
              fill={dim ? '#44566C' : '#FFFFFF'}
            >
              {dim ? n : initials(co.name)}
            </text>
          </>
        );
        tables.push(
          linkTables && co.slug ? (
            <a
              key={n}
              href={`/students/${co.slug}/`}
              aria-label={`Table ${n}: ${co.name}`}
              className="plan-link"
            >
              {/* Transparent padding so the tap target is larger than the drawn table */}
              <rect
                x={x - 5}
                y={y - 6}
                width={L.tw + 10}
                height={L.th + 12}
                fill="transparent"
                className="plan-hit"
              />
              {body}
            </a>
          ) : (
            <g
              key={n}
              className={animate ? 'plan-fill' : undefined}
              style={delay ? { animationDelay: delay } : undefined}
            >
              {body}
            </g>
          ),
        );
        continue;
      }

      tables.push(
        <g key={n}>
          <rect
            x={x + 0.75}
            y={y + 0.75}
            width={L.tw - 1.5}
            height={L.th - 1.5}
            rx="3"
            fill="none"
            stroke={c.muted}
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text
            x={mid(x)}
            y={textY(y)}
            textAnchor="middle"
            fontSize={FONT}
            fontWeight="600"
            fill={c.openText}
          >
            {n}
          </text>
        </g>,
      );
    }
  }

  const wallBottom = L.h - 46;
  const doorRight = showLoadIn ? L.loadin.x + L.loadin.w : L.entrance.x + L.entrance.w;
  return (
    <svg
      viewBox={`0 0 ${L.w} ${L.h}`}
      className={className}
      aria-hidden={linkTables ? undefined : true}
      focusable="false"
      fontFamily="var(--font-display)"
      style={{ fontVariantNumeric: 'tabular-nums lining-nums' }}
    >
      <rect x="6" y="6" width={L.w - 12} height={wallBottom - 6} rx="6" fill={c.floor} />
      {/* Room walls, with door gaps in the south wall */}
      <path
        d={`M${L.entrance.x} ${wallBottom} H12 a6 6 0 0 1 -6 -6 V12 a6 6 0 0 1 6 -6 H${L.w - 12} a6 6 0 0 1 6 6 V${
          wallBottom - 6
        } a6 6 0 0 1 -6 6 H${doorRight}${showLoadIn ? ` M${L.loadin.x} ${wallBottom} H${L.entrance.x + L.entrance.w}` : ''}`}
        fill="none"
        stroke={c.wall}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {tables}
      <rect
        x={L.checkin.x}
        y={L.checkin.y}
        width={L.checkin.w}
        height="30"
        rx="3"
        fill="none"
        stroke={c.wall}
        strokeWidth="1.5"
      />
      <text
        x={L.checkin.x + L.checkin.w / 2}
        y={L.checkin.y + 21}
        textAnchor="middle"
        fontSize={FONT - 1}
        fontWeight="600"
        fill={c.label}
      >
        Student check-in
      </text>
      <text
        x={L.entrance.x + L.entrance.w / 2}
        y={L.h - 16}
        textAnchor="middle"
        fontSize={FONT - 1}
        fontWeight="600"
        fill={c.label}
      >
        Entrance
      </text>
      {showLoadIn && (
        <text
          x={L.loadin.x + L.loadin.w / 2}
          y={L.h - 16}
          textAnchor="middle"
          fontSize={FONT - 1}
          fontWeight="600"
          fill={c.label}
        >
          Load-in
        </text>
      )}
    </svg>
  );
}

/**
 * The event floor plan. Booked tables show company initials; open tables are dashed.
 * - default: one open, standard-placement table is labelled "Could be yours" (home hero)
 * - `highlightTable`: emphasise one company's table (company pages)
 * - `plain`: no highlight (logistics)
 * - `linkTables`: booked tables link to their company pages (student map)
 */
export default function FloorPlan({
  companies,
  tone = 'dark',
  animate = false,
  showLoadIn = false,
  highlightTable,
  plain = false,
  linkTables = false,
  portraitOnly = false,
  label,
}: {
  companies: PlanCompany[];
  tone?: 'dark' | 'light';
  animate?: boolean;
  showLoadIn?: boolean;
  highlightTable?: number;
  plain?: boolean;
  linkTables?: boolean;
  /** Always use the portrait layout (for narrow containers such as a sidebar). */
  portraitOnly?: boolean;
  label: string;
}) {
  const booked = new Set(companies.map((c) => c.table));
  // A standard-placement table just past the central aisle, so its label sits in open floor.
  // (The front row is a Gold/Platinum perk, so it is never offered here.)
  const openPick = [19, 20, 17, 18].find((n) => !booked.has(n)) ?? 32;
  const mode: Mode = highlightTable
    ? { kind: 'highlight', table: highlightTable }
    : plain
      ? { kind: 'plain' }
      : { kind: 'invite' };
  const shared = { companies, mode, openPick, tone, animate, showLoadIn, linkTables };
  return (
    <figure
      className="m-0"
      {...(linkTables ? { role: 'group' } : { role: 'img' })}
      aria-label={label}
    >
      {portraitOnly ? (
        <Plan layout={portrait} {...shared} className="block h-auto w-full" />
      ) : (
        <>
          <Plan layout={landscape} {...shared} className="hidden h-auto w-full sm:block" />
          <Plan layout={portrait} {...shared} className="block h-auto w-full sm:hidden" />
        </>
      )}
    </figure>
  );
}
