import { ImageResponse } from "next/og";

// Imagem de pré-visualização (WhatsApp, Instagram, Facebook, LinkedIn…).
// Gerada no build com a mesma tipografia e paleta do site.
export const alt = "Associação dos Apicultores de Cabo Verde — Mel com endereço.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEXTO = "Mel com endereço.Associação dos Apicultores de Cabo Verde·Sul de MinasProdutores, florações e apiários mapeados";

/** Busca só os glifos usados da Young Serif no Google Fonts (TTF, aceito pelo gerador). */
async function fonte(familia: string) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${familia}&text=${encodeURIComponent(TEXTO)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export default async function Image() {
  const serif = await fonte("Young+Serif");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#12221A",
          color: "#FAF8F5",
          padding: "64px 72px",
          position: "relative",
          fontFamily: serif ? "Young Serif" : "serif",
        }}
      >
        {/* favos ao fundo, à direita */}
        <svg width="520" height="630" viewBox="0 0 520 630" style={{ position: "absolute", right: 0, top: 0 }}>
          {[0, 1, 2, 3, 4].flatMap((col) =>
            [0, 1, 2, 3, 4, 5].map((row) => (
              <polygon
                key={`${col}-${row}`}
                points={hex(90 + col * 99, 40 + row * 114 + (col % 2) * 57, 64)}
                fill="none"
                stroke="#E3A12F"
                strokeOpacity={0.05 + col * 0.035}
                strokeWidth="2"
              />
            )),
          )}
        </svg>

        {/* marca */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 48 48">
            <polygon points="24,2 43,13 43,35 24,46 5,35 5,13" fill="#E3A12F" />
            <path d="M21 19c-7-5-11 3-1 6zM27 19c7-5 11 3 1 6z" fill="#FBF8F1" />
            <rect x="20" y="18" width="8" height="15" rx="4" fill="#22170D" />
            <rect x="20" y="23" width="8" height="2.2" fill="#E3A12F" />
            <rect x="20" y="27.5" width="8" height="2.2" fill="#E3A12F" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 28, lineHeight: 1.15 }}>
            <span>Associação dos Apicultores</span>
            <span style={{ color: "#F3CD7F" }}>de Cabo Verde · Sul de Minas</span>
          </div>
        </div>

        {/* título com o sublinhado feito à mão */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 132, lineHeight: 1 }}>Mel com</div>
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 132, lineHeight: 1.05 }}>
            <div style={{ display: "flex", flexDirection: "column", color: "#E3A12F" }}>
              <span>endereço</span>
              <svg width="560" height="26" viewBox="0 0 560 26" style={{ marginTop: -4 }}>
                <path
                  d="M4 16 C60 4 110 22 170 12 S280 4 340 14 S450 22 556 8"
                  fill="none"
                  stroke="#E3A12F"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span style={{ marginBottom: 22 }}>.</span>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 28, color: "rgba(250,248,245,.75)" }}>
          Produtores, florações e apiários mapeados
        </div>
      </div>
    ),
    {
      ...size,
      fonts: serif ? [{ name: "Young Serif", data: serif, style: "normal", weight: 400 }] : undefined,
    },
  );
}
