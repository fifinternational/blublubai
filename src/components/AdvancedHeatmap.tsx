import { useMemo } from "react";

// Types from the GitHub repository
export type Asset = {
  symbol: string;
  name: string;
  marketCap: number; // relative weight for tile size (in trillions IDR or USD-equivalent)
  changePct: number; // daily % change
  price: number;
};

export type Sector = {
  name: string;
  assets: Asset[];
};

export type Category = {
  id: string;
  label: string;
  description: string;
  sectors: Sector[];
};

// Helper to keep the file readable
const a = (symbol: string, name: string, marketCap: number, changePct: number, price: number): Asset => ({
  symbol, name, marketCap, changePct, price,
});

export const CATEGORIES: Category[] = [
  {
    id: "stocks",
    label: "Saham Syariah",
    description: "ISSI / JII constituents across sectors",
    sectors: [
      {
        name: "Energy",
        assets: [
          a("ADRO", "Adaro Energy", 95, 1.42, 2840),
          a("PTBA", "Bukit Asam", 38, -0.85, 2710),
          a("ITMG", "Indo Tambangraya", 32, 2.10, 25400),
          a("MEDC", "Medco Energi", 28, -1.55, 1340),
          a("HRUM", "Harum Energy", 22, 0.45, 1180),
          a("AKRA", "AKR Corporindo", 30, 0.92, 1525),
        ],
      },
      {
        name: "Basic Materials",
        assets: [
          a("ANTM", "Aneka Tambang", 55, 3.25, 1820),
          a("INCO", "Vale Indonesia", 45, -2.10, 4250),
          a("INTP", "Indocement", 36, 0.55, 7200),
          a("SMGR", "Semen Indonesia", 34, -0.30, 4680),
          a("TINS", "Timah", 18, 4.10, 980),
          a("MDKA", "Merdeka Copper Gold", 60, 1.85, 2540),
        ],
      },
      {
        name: "Consumer Non-Cyclicals",
        assets: [
          a("UNVR", "Unilever Indonesia", 110, -0.75, 2890),
          a("ICBP", "Indofood CBP", 130, 1.20, 11200),
          a("INDF", "Indofood Sukses", 75, 0.40, 6850),
          a("MYOR", "Mayora Indah", 55, 0.10, 2480),
          a("CPIN", "Charoen Pokphand", 80, -1.10, 4920),
          a("KLBF", "Kalbe Farma", 90, 0.65, 1740),
        ],
      },
      {
        name: "Consumer Cyclicals",
        assets: [
          a("ACES", "Ace Hardware", 25, 1.95, 870),
          a("MAPI", "Mitra Adiperkasa", 28, -0.55, 1680),
          a("ERAA", "Erajaya Swasembada", 14, 2.30, 432),
          a("RALS", "Ramayana Lestari", 9, -1.80, 645),
          a("LPPF", "Matahari Dept Store", 11, 0.20, 1875),
        ],
      },
      {
        name: "Healthcare",
        assets: [
          a("KAEF", "Kimia Farma", 12, -2.40, 870),
          a("INAF", "Indofarma", 5, -3.10, 410),
          a("SIDO", "Industri Jamu Sido Muncul", 22, 0.95, 685),
          a("MIKA", "Mitra Keluarga", 40, 1.30, 2870),
        ],
      },
      {
        name: "Industrials",
        assets: [
          a("ASII", "Astra International", 220, 0.75, 5200),
          a("UNTR", "United Tractors", 95, 1.60, 26450),
          a("AUTO", "Astra Otoparts", 12, -0.40, 2510),
          a("WIKA", "Wijaya Karya", 8, -2.85, 320),
        ],
      },
      {
        name: "Infrastructure",
        assets: [
          a("TLKM", "Telkom Indonesia", 320, -1.20, 3210),
          a("EXCL", "XL Axiata", 30, 0.85, 2280),
          a("ISAT", "Indosat", 90, 2.40, 11250),
          a("JSMR", "Jasa Marga", 35, 0.55, 4760),
          a("PGAS", "Perusahaan Gas Negara", 32, 1.10, 1340),
        ],
      },
      {
        name: "Properties & Real Estate",
        assets: [
          a("BSDE", "Bumi Serpong Damai", 22, -0.95, 1080),
          a("PWON", "Pakuwon Jati", 21, 0.30, 438),
          a("SMRA", "Summarecon Agung", 15, 1.45, 615),
          a("CTRA", "Ciputra Development", 24, -0.20, 1290),
        ],
      },
    ],
  },
  {
    id: "sukuk",
    label: "Sukuk / Islamic Bonds",
    description: "Government & corporate sukuk",
    sectors: [
      {
        name: "Sovereign Sukuk (SBSN)",
        assets: [
          a("PBS003", "Project Based Sukuk 003", 60, 0.12, 102.4),
          a("PBS012", "Project Based Sukuk 012", 75, -0.08, 99.8),
          a("PBS028", "Project Based Sukuk 028", 50, 0.22, 101.1),
          a("PBS032", "Project Based Sukuk 032", 45, 0.05, 100.3),
          a("ST010", "Sukuk Tabungan ST010", 30, 0.00, 100.0),
          a("SR018", "Sukuk Ritel SR018", 40, 0.18, 100.9),
          a("SR019", "Sukuk Ritel SR019", 42, 0.10, 100.5),
        ],
      },
      {
        name: "Corporate Sukuk",
        assets: [
          a("SMII01", "Sukuk Mudharabah Indosat", 18, -0.15, 99.6),
          a("SMBR02", "Sukuk Ijarah Semen Baturaja", 12, 0.08, 100.2),
          a("SMTLKM", "Sukuk Telkom", 25, 0.25, 101.0),
          a("SMADRO", "Sukuk Adaro", 20, -0.30, 99.4),
          a("SMPLN", "Sukuk Ijarah PLN", 35, 0.14, 100.6),
        ],
      },
      {
        name: "Global Sukuk",
        assets: [
          a("INDOIS", "Indonesia Global Sukuk", 80, 0.35, 103.2),
          a("MALAYS", "Malaysia Sovereign Sukuk", 70, -0.20, 101.8),
          a("SAUDI", "Saudi Arabia Sukuk", 90, 0.45, 104.1),
          a("UAE", "UAE Sovereign Sukuk", 55, 0.10, 100.7),
        ],
      },
    ],
  },
  {
    id: "reksadana",
    label: "Reksadana Syariah",
    description: "Sharia mutual funds",
    sectors: [
      {
        name: "Saham Syariah",
        assets: [
          a("MNCDS", "Manulife Syariah Sektoral", 25, 1.85, 2450),
          a("BNPSE", "BNP Paribas Pesona Syariah", 30, 1.20, 3120),
          a("SCHRS", "Schroder Syariah Balanced", 22, 0.65, 1875),
          a("MANSE", "Mandiri Syariah Equity", 28, 2.10, 2980),
          a("BTPNS", "BTPN Syariah Equity", 14, -0.40, 1240),
        ],
      },
      {
        name: "Pendapatan Tetap Syariah",
        assets: [
          a("MNCFS", "Manulife Sukuk Pendapatan", 35, 0.32, 1620),
          a("BNPFS", "BNP Paribas Prima Sukuk", 30, 0.18, 1545),
          a("MANFS", "Mandiri Sukuk Pendapatan", 28, 0.25, 1488),
          a("SCHFS", "Schroder Sukuk Income", 22, -0.10, 1402),
        ],
      },
      {
        name: "Campuran & Pasar Uang",
        assets: [
          a("MNCMS", "Manulife Mixed Syariah", 18, 0.85, 1340),
          a("BNPMS", "BNP Paribas Mixed Syariah", 20, 0.55, 1410),
          a("MANMS", "Mandiri Pasar Uang Syariah", 15, 0.05, 1102),
          a("BSIMM", "BSI Money Market Syariah", 12, 0.04, 1095),
        ],
      },
    ],
  },
  {
    id: "commodities",
    label: "Komoditas",
    description: "Gold, silver & precious metals",
    sectors: [
      {
        name: "Precious Metals",
        assets: [
          a("XAU", "Gold (Emas) — per oz", 200, 1.25, 2685),
          a("XAG", "Silver (Perak) — per oz", 90, 2.40, 31.45),
          a("ANTM-LM", "ANTAM Logam Mulia 1g", 60, 1.10, 1485000),
          a("UBS-LM", "UBS Gold 1g", 50, 1.05, 1462000),
          a("XPT", "Platinum — per oz", 35, -0.85, 985),
          a("XPD", "Palladium — per oz", 25, -1.40, 1042),
        ],
      },
      {
        name: "Gold Derivatives (Sharia)",
        assets: [
          a("PGOLD", "Pegadaian Tabungan Emas", 40, 1.15, 1478),
          a("BSIE", "BSI Emas Digital", 35, 1.20, 1481),
          a("INDGOLD", "Indogold Digital", 28, 1.18, 1480),
          a("TREASUR", "Treasury Emas Digital", 30, 1.22, 1483),
        ],
      },
    ],
  },
];

export function colorForChange(pct: number): string {
  if (pct >= 2.5) return "rgb(34, 197, 94)"; // green-500
  if (pct >= 1) return "rgb(74, 222, 128)"; // green-400
  if (pct > 0.1) return "rgb(134, 239, 172)"; // green-300
  if (pct >= -0.1) return "rgb(156, 163, 175)"; // gray-400
  if (pct > -1) return "rgb(251, 146, 60)"; // orange-400
  if (pct > -2.5) return "rgb(248, 113, 113)"; // red-400
  return "rgb(239, 68, 68)"; // red-500
}

// Simple squarified-ish treemap: rows of tiles where width within a row is
// proportional to marketCap and row heights are proportional to row totals.
function layoutSector(assets: Asset[], width: number, height: number) {
  const sorted = [...assets].sort((x, y) => y.marketCap - x.marketCap);
  const total = sorted.reduce((s, x) => s + x.marketCap, 0) || 1;

  // Decide rows: roughly sqrt(n) rows
  const rowCount = Math.max(1, Math.round(Math.sqrt(sorted.length)));
  const rows: typeof sorted[] = Array.from({ length: rowCount }, () => []);
  const rowSums = new Array(rowCount).fill(0);
  // Greedy: place each into the currently smallest row
  for (const item of sorted) {
    let idx = 0;
    for (let i = 1; i < rowCount; i++) if (rowSums[i] < rowSums[idx]) idx = i;
    rows[idx].push(item);
    rowSums[idx] += item.marketCap;
  }

  const tiles: { x: number; y: number; w: number; h: number; asset: typeof sorted[number] }[] = [];
  let y = 0;
  rows.forEach((row, i) => {
    const rowTotal = rowSums[i] || 1;
    const rowH = (rowTotal / total) * height;
    let x = 0;
    row.forEach((asset) => {
      const w = (asset.marketCap / rowTotal) * width;
      tiles.push({ x, y, w, h: rowH, asset });
      x += w;
    });
    y += rowH;
  });
  return tiles;
}

interface AdvancedHeatmapProps {
  category: Category;
}

export function AdvancedHeatmap({ category }: AdvancedHeatmapProps) {
  // Compute sector heights proportional to total marketCap
  const sectors = useMemo(() => {
    return category.sectors.map((s) => ({
      ...s,
      total: s.assets.reduce((sum, a) => sum + a.marketCap, 0),
    }));
  }, [category]);

  const grandTotal = sectors.reduce((s, x) => s + x.total, 0) || 1;

  return (
    <div className="finviz-card p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[11px] font-black uppercase text-teal-500 flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-br from-green-500 to-red-500 rounded" />
          {category.label}
        </h3>
        <p className="text-[9px] text-[var(--text-muted)]">{category.description}</p>
      </div>
      
      <div className="w-full h-[500px] rounded-lg overflow-hidden border border-[var(--border-color)] bg-[var(--bg-secondary)]">
        <div className="grid h-full" style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}>
          {sectors.map((sector) => {
            // Span columns proportional to sector weight (min 3, max 12)
            const span = Math.max(3, Math.min(12, Math.round((sector.total / grandTotal) * 24)));
            return (
              <SectorBlock key={sector.name} sector={sector} colSpan={span} />
            );
          })}
        </div>
      </div>
      
      {/* Legend */}
      <div className="mt-4 flex items-center justify-between text-[9px]">
        <div className="flex items-center gap-4">
          <span className="text-[var(--text-muted)]">Market Cap:</span>
          <span className="text-green-500">▲ Gainers</span>
          <span className="text-gray-400">■ Flat</span>
          <span className="text-red-500">▼ Losers</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[var(--text-muted)]">Tile size = Market Cap</span>
        </div>
      </div>
    </div>
  );
}

function SectorBlock({
  sector,
  colSpan,
}: {
  sector: Sector & { total: number };
  colSpan: number;
}) {
  const W = 1000;
  const H = 600;
  const tiles = useMemo(() => layoutSector(sector.assets, W, H), [sector]);

  return (
    <div
      className="relative border border-[var(--border-color)] overflow-hidden"
      style={{ gridColumn: `span ${colSpan} / span ${colSpan}` }}
    >
      <div className="absolute top-1 left-2 z-10 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)] pointer-events-none">
        {sector.name}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="w-full h-full block">
        {tiles.map((t) => {
          const fill = colorForChange(t.asset.changePct);
          const fontSize = Math.min(t.w, t.h) * 0.16;
          const showText = t.w > 60 && t.h > 40;
          const showPct = t.w > 80 && t.h > 60;
          return (
            <g key={t.asset.symbol}>
              <rect
                x={t.x + 1}
                y={t.y + 1}
                width={Math.max(0, t.w - 2)}
                height={Math.max(0, t.h - 2)}
                fill={fill}
                stroke="var(--bg-primary)"
                strokeWidth={1}
                className="cursor-pointer hover:opacity-80 transition-opacity"
              >
                <title>{`${t.asset.symbol} — ${t.asset.name}\n${t.asset.changePct >= 0 ? "+" : ""}${t.asset.changePct.toFixed(2)}%  •  ${t.asset.price.toLocaleString()}`}</title>
              </rect>
              {showText && (
                <text
                  x={t.x + t.w / 2}
                  y={t.y + t.h / 2 - (showPct ? fontSize * 0.4 : 0)}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="var(--text-primary)"
                  fontWeight={700}
                  fontSize={fontSize}
                  style={{ pointerEvents: "none" }}
                >
                  {t.asset.symbol}
                </text>
              )}
              {showPct && (
                <text
                  x={t.x + t.w / 2}
                  y={t.y + t.h / 2 + fontSize * 0.7}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="var(--text-secondary)"
                  fontSize={fontSize * 0.7}
                  style={{ pointerEvents: "none" }}
                >
                  {t.asset.changePct >= 0 ? "+" : ""}
                  {t.asset.changePct.toFixed(2)}%
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
