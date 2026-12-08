/**
 * Ilustrações próprias em traço de gravura (linha fina + hachura), no espírito
 * de prancha botânica e rótulo artesanal. Todas usam `currentColor`.
 *
 * Cada traço tem a classe `t` e pathLength=1: dentro de um <Reveal>, o desenho
 * "se faz" na tela quando entra na viewport (ver .t em globals.css).
 */
import type { CSSProperties, ReactNode } from "react";

type Svg = { className?: string; titulo?: string };

const atraso = (ms?: number) => (ms ? ({ "--td": `${ms}ms` } as CSSProperties) : undefined);

/** Traço que se desenha. */
function L({ d, td, w }: { d: string; td?: number; w?: number }) {
  return <path className="t" pathLength={1} d={d} style={atraso(td)} strokeWidth={w} />;
}

function Base({ viewBox, className, titulo, children, w = 1.2 }: Svg & { viewBox: string; children: ReactNode; w?: number }) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      {titulo && <title>{titulo}</title>}
      {children}
    </svg>
  );
}

/* Gira um mesmo traço em torno de um centro (pétalas, estames). */
function Radial({ d, n, cx, cy, td = 0, passo = 60 }: { d: string; n: number; cx: number; cy: number; td?: number; passo?: number }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} transform={`rotate(${(360 / n) * i} ${cx} ${cy})`}>
          <L d={d} td={td + i * passo} />
        </g>
      ))}
    </>
  );
}

/* ───────────── Abelha (vista de cima) ───────────── */
export function Abelha({ className, titulo }: Svg) {
  return (
    <Base viewBox="0 0 120 100" className={className} titulo={titulo}>
      {/* asas */}
      <L d="M52 40 C36 22 14 24 12 36 C10 48 30 52 52 46" td={0} />
      <L d="M68 40 C84 22 106 24 108 36 C110 48 90 52 68 46" td={0} />
      <L d="M52 48 C38 50 26 60 30 68 C34 74 46 64 53 52" td={200} />
      <L d="M68 48 C82 50 94 60 90 68 C86 74 74 64 67 52" td={200} />
      {/* nervuras */}
      <L d="M50 43 C38 38 26 36 16 37" td={500} w={0.7} />
      <L d="M70 43 C82 38 94 36 104 37" td={500} w={0.7} />
      <L d="M40 34 L34 46 M30 33 L26 44" td={650} w={0.7} />
      <L d="M80 34 L86 46 M90 33 L94 44" td={650} w={0.7} />
      {/* cabeça, tórax, abdômen */}
      <L d="M60 19 a9 9 0 1 0 0.01 0" td={300} />
      <L d="M49 44 a11 10 0 1 0 22 0 a11 10 0 1 0 -22 0" td={350} />
      <L d="M60 53 C72 53 76 66 74 76 C72 86 64 92 60 95 C56 92 48 86 46 76 C44 66 48 53 60 53Z" td={400} />
      {/* listras e hachura */}
      <L d="M48 64 Q60 70 72 64 M47 73 Q60 79 73 73 M49 82 Q60 88 71 82" td={800} />
      <L d="M52 66 l-1 5 M56 67 l-1 6 M60 68 v6 M64 67 l1 6 M68 66 l1 5" td={1000} w={0.6} />
      <L d="M54 40 l2 8 M58 38 l1 10 M62 38 l-1 10 M66 40 l-2 8" td={1000} w={0.6} />
      {/* antenas e patas */}
      <L d="M56 21 C52 14 48 10 43 9 M64 21 C68 14 72 10 77 9" td={600} />
      <L d="M50 47 L40 52 L35 59 M50 51 L42 60 L40 69 M52 55 L45 66 L44 76" td={900} w={0.9} />
      <L d="M70 47 L80 52 L85 59 M70 51 L78 60 L80 69 M68 55 L75 66 L76 76" td={900} w={0.9} />
    </Base>
  );
}

/* Abelhinha em voo (mini, para espalhar). */
function AbelhaMini({ x, y, r = 0, td = 0 }: { x: number; y: number; r?: number; td?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <L d="M-4 0 a4 2.6 0 1 0 8 0 a4 2.6 0 1 0 -8 0" td={td} />
      <L d="M-1 -2 C-4 -8 -9 -7 -7 -3 M1 -2 C4 -8 9 -7 7 -3" td={td + 150} w={0.8} />
      <L d="M-1.5 -2.4 v4.8 M1.2 -2.5 v5" td={td + 300} w={0.8} />
    </g>
  );
}

/* ───────────── Colmeia (caixa Langstroth sobre cavalete) ───────────── */
export function Colmeia({ className, titulo }: Svg) {
  return (
    <Base viewBox="0 0 200 220" className={className} titulo={titulo}>
      {/* telhado e tampa */}
      <L d="M30 36 L100 18 L170 36" td={0} />
      <L d="M22 36 H178 V50 H22 Z" td={150} />
      <L d="M40 30 l6 -1.5 M60 25 l6 -1.5 M80 20.5 l6 -1.5 M114 21 l6 1.5 M134 26 l6 1.5 M154 31 l6 1.5" td={700} w={0.6} />
      {/* melgueira */}
      <L d="M32 50 H168 V100 H32 Z" td={300} />
      <L d="M88 74 Q100 69 112 74" td={800} />
      <L d="M40 60 Q70 58 100 61 T160 59 M40 91 Q80 93 120 90 T160 92" td={900} w={0.6} />
      {/* ninho */}
      <L d="M32 100 H168 V168 H32 Z" td={450} />
      <L d="M86 126 Q100 120 114 126" td={850} />
      <L d="M40 111 Q90 109 160 112 M40 144 Q100 146 160 143 M40 157 Q90 159 160 156" td={950} w={0.6} />
      {/* alvado e tábua de pouso */}
      <L d="M70 161 H130 V168 H70 Z" td={1000} />
      <L d="M60 168 H140 L147 176 H53 Z" td={1050} />
      {/* cavalete */}
      <L d="M36 176 H164 M42 176 V206 M158 176 V206 M42 192 H158" td={1150} />
      {/* chão e capim */}
      <L d="M6 206 H194" td={1300} />
      <L d="M14 206 Q17 195 20 206 Q23 192 27 206 Q30 197 32 206 M168 206 Q171 194 175 206 Q178 196 181 206 Q184 191 187 206" td={1450} w={0.9} />
      {/* abelhas chegando */}
      <AbelhaMini x={160} y={150} r={-20} td={1500} />
      <AbelhaMini x={178} y={128} r={15} td={1650} />
      <AbelhaMini x={146} y={132} r={-40} td={1800} />
      <L d="M112 164 C130 160 140 158 156 151 M182 132 C186 140 172 150 162 150" td={1900} w={0.5} />
    </Base>
  );
}

/* ───────────── Floradas (raminhos botânicos) ───────────── */
function Silvestre({ className }: Svg) {
  return (
    <Base viewBox="0 0 120 140" className={className}>
      <L d="M60 138 C58 112 64 90 60 56" td={0} />
      <L d="M60 112 C46 106 38 94 40 84 C50 88 58 98 60 112 M60 112 C54 102 48 94 41 86" td={250} />
      <L d="M61 94 C74 88 82 78 80 68 C70 72 63 82 61 94 M61 94 C68 84 74 76 79 70" td={400} />
      <L d="M47 99 l4 -3 M51 104 l3 -4 M70 85 l-4 -2 M74 80 l-4 -2" td={1100} w={0.6} />
      <L d="M61 76 C68 68 76 62 84 58 M84 58 C88 50 94 52 92 58 C90 64 84 62 84 58" td={500} />
      <Radial d="M60 42 C55 33 57 25 60 21 C63 25 65 33 60 42" n={9} cx={60} cy={48} td={600} passo={70} />
      <L d="M54 48 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0" td={1200} />
      <L d="M57 46 h.1 M60 44 h.1 M63 46 h.1 M58 50 h.1 M62 50 h.1" td={1400} w={1.6} />
    </Base>
  );
}

function Eucalipto({ className }: Svg) {
  return (
    <Base viewBox="0 0 120 140" className={className}>
      <L d="M14 14 C46 26 68 58 74 134" td={0} />
      <L d="M30 22 C26 42 28 62 36 80 C40 62 38 42 30 22 M31 26 C32 46 34 62 36 78" td={200} />
      <L d="M52 38 C58 56 58 78 52 98 C46 78 46 56 52 38 M52 42 V96" td={350} />
      <L d="M70 74 C84 86 92 104 92 124 C80 110 72 92 70 74 M71 78 C80 92 88 106 91 122" td={500} />
      <L d="M44 30 C56 26 66 18 72 8" td={450} />
      <Radial d="M84 32 L84 22" n={14} cx={84} cy={36} td={700} passo={40} />
      <L d="M80 36 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0" td={650} />
      <L d="M68 14 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0 M68 14 Q72 6 76 14" td={900} />
      <L d="M33 40 l2 1 M33 52 l2 1 M33 64 l2 1 M50 56 l-3 1 M50 70 l-3 1 M80 96 l2 -2 M84 106 l2 -2" td={1300} w={0.6} />
    </Base>
  );
}

function Laranjeira({ className }: Svg) {
  return (
    <Base viewBox="0 0 120 140" className={className}>
      <L d="M18 134 C36 104 58 80 86 50" td={0} />
      <L d="M40 104 C24 98 16 82 22 72 C36 76 44 90 40 104 M40 104 C34 92 28 82 23 74" td={250} />
      <L d="M60 80 C62 64 72 54 84 54 C82 68 72 78 60 80 M60 80 C68 70 76 62 83 56" td={400} />
      <L d="M50 92 C58 98 72 100 78 94 C70 88 58 88 50 92" td={550} />
      <Radial d="M86 44 C80 34 82 26 86 23 C90 26 92 34 86 44" n={5} cx={86} cy={48} td={650} passo={110} />
      <L d="M86 48 L82 38 M86 48 L90 38 M86 48 L86 36 M86 48 L80 42 M86 48 L92 42" td={1200} w={0.7} />
      <L d="M70 108 a10 10 0 1 0 0.01 0 M69 108 Q67 102 66 98" td={800} />
      <L d="M65 118 h.1 M70 122 h.1 M75 116 h.1 M72 126 h.1" td={1400} w={1.4} />
      <L d="M26 84 l3 2 M30 90 l3 2 M68 64 l2 3 M74 60 l2 3" td={1300} w={0.6} />
    </Base>
  );
}

function CipoUva({ className }: Svg) {
  return (
    <Base viewBox="0 0 120 140" className={className}>
      <L d="M8 28 C40 18 62 48 52 80 C44 104 72 122 108 108" td={0} />
      <L d="M28 24 C24 14 32 8 37 13 C40 17 36 20 33 17" td={500} w={0.9} />
      <L d="M92 114 C98 122 106 118 104 112 C102 108 98 110 99 113" td={600} w={0.9} />
      <L d="M54 46 C66 36 86 40 90 54 C93 64 86 70 82 76 C78 70 68 66 60 70 C54 62 48 54 54 46Z" td={250} />
      <L d="M60 70 C66 60 74 54 84 52 M68 64 L64 50 M76 58 L86 64" td={700} w={0.7} />
      {[
        [66, 90],
        [74, 92],
        [70, 99],
        [78, 100],
        [62, 98],
        [74, 107],
        [66, 106],
      ].map(([x, y], i) => (
        <L key={i} d={`M${x - 4} ${y} a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0`} td={800 + i * 90} />
      ))}
      <L d="M60 82 C64 84 68 86 70 88" td={750} w={0.8} />
      <L d="M62 52 l2 2 M70 46 l2 2 M80 48 l1 3" td={1400} w={0.6} />
    </Base>
  );
}

export const FLORADA_ILUSTRACAO: Record<string, (p: Svg) => ReactNode> = {
  silvestre: Silvestre,
  eucalipto: Eucalipto,
  laranjeira: Laranjeira,
  "cipo-uva": CipoUva,
};

/* ───────────── Paisagem do Sul de Minas ───────────── */
/** Serra ao fundo, eucaliptos, morro com cafezal em curva de nível, apiário e flores. */
export function Paisagem({ className, titulo }: Svg) {
  const fileirasCafe = Array.from({ length: 6 }).map((_, i) => {
    const y = 158 + i * 9;
    return `M${600 + i * 6} ${y} C${700} ${y - 6 + i} ${800} ${y + 6 + i * 2} ${900 - i * 4} ${y + 18 + i * 2}`;
  });
  const caixas = [150, 182, 214, 246];
  return (
    <Base viewBox="0 0 1200 260" className={className} titulo={titulo} w={1}>
      {/* serra ao fundo */}
      <L d="M0 150 C80 120 140 90 210 100 C260 108 300 70 360 60 C420 50 460 95 520 92 C600 88 640 40 720 38 C790 36 830 85 900 88 C960 90 1010 60 1080 66 C1140 72 1170 90 1200 96" td={0} />
      <L d="M330 72 l-12 20 M346 64 l-10 24 M700 44 l-14 26 M716 40 l-10 30 M736 42 l-6 24 M1060 70 l-10 18" td={1600} w={0.6} />
      {/* eucaliptos na encosta */}
      {[236, 252, 268, 282].map((x, i) => (
        <g key={x}>
          <L d={`M${x} ${112 - i} V${82 - i * 3}`} td={600 + i * 120} w={0.8} />
          <L d={`M${x} ${82 - i * 3} C${x - 7} ${72 - i * 3} ${x - 5} ${58 - i * 3} ${x} ${50 - i * 3} C${x + 5} ${58 - i * 3} ${x + 7} ${72 - i * 3} ${x} ${82 - i * 3}`} td={700 + i * 120} w={0.8} />
        </g>
      ))}
      {/* morro próximo */}
      <L d="M0 210 C120 178 220 166 340 178 C460 190 520 150 640 148 C760 146 840 185 960 182 C1060 178 1130 162 1200 166" td={300} />
      {/* cafezal em curva de nível */}
      {fileirasCafe.map((d, i) => (
        <path key={i} className="surge" pathLength={1} d={d} strokeDasharray="0.012 0.018" style={atraso(900 + i * 120)} strokeWidth={1.8} />
      ))}
      {/* apiário */}
      {caixas.map((x, i) => (
        <g key={x}>
          <L d={`M${x} ${190 - i * 2} h20 v-14 h-20 z M${x - 3} ${176 - i * 2} h26 l-4 -5 h-18 z M${x + 6} ${190 - i * 2} v-3 h8 v3`} td={1200 + i * 140} w={0.9} />
          <L d={`M${x + 3} ${190 - i * 2} v6 M${x + 17} ${190 - i * 2} v6`} td={1300 + i * 140} w={0.8} />
        </g>
      ))}
      <AbelhaMini x={292} y={160} r={-15} td={1900} />
      <AbelhaMini x={318} y={148} r={20} td={2050} />
      <L d="M272 172 C284 168 290 166 288 162 M300 158 C306 156 310 152 314 150" td={2100} w={0.5} />
      {/* flores em primeiro plano */}
      {[
        [40, 250],
        [70, 255],
        [1110, 250],
        [1150, 256],
      ].map(([x, y], i) => (
        <g key={i}>
          <L d={`M${x} ${y} C${x - 2} ${y - 20} ${x + 4} ${y - 34} ${x} ${y - 44}`} td={1500 + i * 100} w={0.9} />
          <L d={`M${x} ${y - 20} C${x - 10} ${y - 24} ${x - 14} ${y - 32} ${x - 12} ${y - 36} C${x - 6} ${y - 32} ${x - 2} ${y - 26} ${x} ${y - 20}`} td={1600 + i * 100} w={0.8} />
          <Radial d={`M${x} ${y - 48} C${x - 3} ${y - 54} ${x - 1} ${y - 58} ${x} ${y - 60} C${x + 1} ${y - 58} ${x + 3} ${y - 54} ${x} ${y - 48}`} n={7} cx={x} cy={y - 47} td={1700 + i * 100} passo={50} />
        </g>
      ))}
      {/* sol nascente */}
      <L d="M1010 40 a22 22 0 1 0 0.01 0" td={400} />
      <Radial d="M1010 34 V26" n={12} cx={1010} cy={62} td={500} passo={60} />
    </Base>
  );
}

/* ───────────── Produtos da colmeia (ícones de catálogo) ───────────── */
const hexD = (cx: number, cy: number, r = 3.4) => {
  const h = r * 0.866;
  return `M${cx - r} ${cy} L${cx - r / 2} ${cy - h} L${cx + r / 2} ${cy - h} L${cx + r} ${cy} L${cx + r / 2} ${cy + h} L${cx - r / 2} ${cy + h} Z`;
};

const PRODUTO_TRACOS: Record<string, ReactNode> = {
  // pote de mel com rótulo e escorrido na tampa
  mel: (
    <>
      <L d="M15 9 h18 v6 h-18 Z" />
      <L d="M14 18 h20 c2 0 3 2 3 4 v15 c0 3 -2 5 -5 5 h-16 c-3 0 -5 -2 -5 -5 v-15 c0 -2 1 -4 3 -4 Z" td={150} />
      <L d="M16 15 v3 M32 15 v3" td={250} />
      <L d="M17 25 h14 v10 h-14 Z" td={400} />
      <L d="M20 28.5 h8 M20 31.5 h5" td={600} w={0.9} />
      <L d="M21 15 c0 2.5 1.6 2.6 1.6 4.6 c0 1.2 -1.6 1.2 -1.6 0" td={700} w={0.9} />
    </>
  ),
  // quadro de favo com alvéolos
  favo: (
    <>
      <L d="M5 10 h38 M9 10 v30 h30 v-30" />
      {[
        [15, 19], [21.5, 22.5], [28, 19], [34.5, 22.5],
        [15, 26], [21.5, 29.5], [28, 26], [34.5, 29.5],
        [15, 33], [28, 33],
      ].map(([x, y], i) => (
        <L key={i} d={hexD(x - 1.5, y)} td={200 + i * 60} w={0.9} />
      ))}
    </>
  ),
  // frasco conta-gotas de própolis
  propolis: (
    <>
      <L d="M21 12 v-5 c0 -2.5 6 -2.5 6 0 v5" />
      <L d="M19 12 h10 v4 h-10 Z" td={150} />
      <L d="M18 16 h12 l2 4 v18 c0 2 -1 3 -3 3 h-10 c-2 0 -3 -1 -3 -3 v-18 Z" td={250} />
      <L d="M19 26 h10 v8 h-10 Z" td={450} w={0.9} />
      <L d="M39 27 c-2 3 -3 4.5 -3 6 a3 3 0 0 0 6 0 c0 -1.5 -1 -3 -3 -6 Z" td={650} />
    </>
  ),
  // tigela com grãos de pólen
  polen: (
    <>
      <L d="M7 27 h34 c0 8 -7 13 -17 13 s-17 -5 -17 -13 Z" />
      <L d="M18 40 l-1 3 h14 l-1 -3" td={150} />
      {[
        [14, 24], [19, 23], [24, 22], [29, 23], [34, 24],
        [16.5, 20], [21.5, 19], [26.5, 19], [31.5, 20], [19, 16], [24, 15.5], [29, 16],
      ].map(([x, y], i) => (
        <L key={i} d={`M${x - 2} ${y} a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0`} td={300 + i * 50} w={0.9} />
      ))}
    </>
  ),
  // vela de cera enrolada
  cera: (
    <>
      <L d="M24 6 c-3 4 -3.5 7 0 8.5 c3.5 -1.5 3 -4.5 0 -8.5 Z" />
      <L d="M24 14.5 v3.5" td={150} />
      <L d="M18 18 h12 v23 h-12 Z" td={250} />
      <L d="M18 23 l12 3 M18 29 l12 3 M18 35 l12 3" td={450} w={0.9} />
      <L d="M12 41 h24" td={600} />
    </>
  ),
  // garrafa de hidromel / derivados
  derivados: (
    <>
      <L d="M21 4 h6 v3 h-6 Z" />
      <L d="M21 7 v7 l-4 6 v19 c0 2 1 3 3 3 h8 c2 0 3 -1 3 -3 v-19 l-4 -6 v-7" td={150} />
      <L d="M18 26 h12 v9 h-12 Z" td={400} w={0.9} />
      <L d={hexD(24, 30.5, 2.6)} td={600} w={0.9} />
    </>
  ),
};

export function IconeProduto({ categoria, className }: Svg & { categoria: string }) {
  return (
    <Base viewBox="0 0 48 48" className={className} w={1.3}>
      {PRODUTO_TRACOS[categoria] ?? PRODUTO_TRACOS.mel}
    </Base>
  );
}
