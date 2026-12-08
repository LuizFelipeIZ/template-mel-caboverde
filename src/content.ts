// Conteúdo editável da landing page.
// Troque aqui textos, contatos, produtores e o vídeo sem mexer no layout.

// Endereço público do site (usado em SEO, sitemap e imagem de compartilhamento).
// Ao ganhar domínio próprio, troque aqui.
export const SITE = {
  url: "https://template-mel-caboverde.vercel.app",
  nome: "Associação dos Apicultores de Cabo Verde",
  descricao:
    "Mel puro, com origem mapeada, direto dos apiários de Cabo Verde (MG). Conheça os produtores, as florações e o mapeamento de apiários feito com o IFSULDEMINAS e o GEGAM.",
};

export const CONTATO = {
  whatsapp: "", // ex.: "5535999999999" (só números, com DDI 55)
  email: "",
  instagram: "",
  cidade: "Cabo Verde · Sul de Minas Gerais",
};

export const whatsappLink = (msg: string) =>
  CONTATO.whatsapp
    ? `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(msg)}`
    : "#contato";

// Vídeo institucional: cole o ID do YouTube (o trecho depois de "v=" na URL).
// Enquanto estiver vazio, o player mostra o estado "em breve".
export const VIDEO = {
  youtubeId: "",
  titulo: "Do pasto apícola à mesa",
  duracao: "", // ex.: "3:42"
  thumbnail:
    "https://images.unsplash.com/photo-1473973266408-ed4e27abdd47?q=80&w=1600&auto=format&fit=crop",
};

export const NAV = [
  { href: "#associacao", label: "Associação" },
  { href: "#video", label: "Vídeo", destaque: true },
  { href: "#produtores", label: "Produtores" },
  { href: "#mapeamento", label: "Mapeamento" },
  { href: "#floracoes", label: "Florações" },
];

export type Floracao = {
  id: string;
  nome: string;
  cor: string; // tom do mel
  claro: string;
  mapa: string; // cor do marcador no mapa
  nota: string;
  perfil: { label: string; valor: number }[];
};

export const FLORACOES: Floracao[] = [
  {
    id: "silvestre",
    nome: "Silvestre",
    cor: "#8A4B12",
    claro: "#D08A3A",
    mapa: "#E8A93B",
    nota: "Sabor intenso e aroma marcante, vindo da vegetação nativa preservada.",
    perfil: [
      { label: "Intensidade", valor: 85 },
      { label: "Doçura", valor: 60 },
      { label: "Floral", valor: 70 },
    ],
  },
  {
    id: "eucalipto",
    nome: "Eucalipto",
    cor: "#C98516",
    claro: "#F2CB7C",
    mapa: "#8FB07A",
    nota: "Âmbar claro, sabor suave e levemente mentolado.",
    perfil: [
      { label: "Intensidade", valor: 55 },
      { label: "Doçura", valor: 70 },
      { label: "Floral", valor: 45 },
    ],
  },
  {
    id: "laranjeira",
    nome: "Laranjeira",
    cor: "#C9832B",
    claro: "#F3C673",
    mapa: "#E07B39",
    nota: "Aroma cítrico e floral, com doçura equilibrada.",
    perfil: [
      { label: "Intensidade", valor: 45 },
      { label: "Doçura", valor: 80 },
      { label: "Floral", valor: 90 },
    ],
  },
  {
    id: "cipo-uva",
    nome: "Cipó-uva",
    cor: "#4E2C0E",
    claro: "#8A5A1E",
    mapa: "#B07A4A",
    nota: "Escuro e encorpado, com notas amadeiradas.",
    perfil: [
      { label: "Intensidade", valor: 95 },
      { label: "Doçura", valor: 50 },
      { label: "Floral", valor: 40 },
    ],
  },
];

// Catálogo de cada produtor: o que sai da colmeia além do mel de uma florada.
// Cada produto tem uma categoria (define o desenho e o filtro), as embalagens
// disponíveis e, se for mel, a florada. "sazonal" marca o que depende da época.
export type CategoriaProduto = "mel" | "favo" | "propolis" | "polen" | "cera" | "derivados";

export const CATEGORIAS: Record<CategoriaProduto, string> = {
  mel: "Mel",
  favo: "Favo",
  propolis: "Própolis",
  polen: "Pólen",
  cera: "Cera",
  derivados: "Derivados",
};

export type Produto = {
  nome: string;
  categoria: CategoriaProduto;
  embalagens: string[];
  floracao?: string; // id de FLORACOES, quando for mel
  nota?: string;
  sazonal?: boolean;
};

export type Produtor = {
  nome: string;
  local: string;
  cidade: string;
  floracao: string;
  desde: string;
  desc: string;
  imagem: string;
  produtos: Produto[];
};

// ATENÇÃO: os produtos abaixo são exemplos para demonstrar o catálogo.
// Substitua pela lista real de cada produtor antes de divulgar.
export const PRODUTORES: Produtor[] = [
  {
    nome: "Família Carvalho",
    local: "Sítio Alto da Serra",
    cidade: "Cabo Verde/MG",
    floracao: "silvestre",
    desde: "Há 15 anos",
    desc: "Manejo orgânico e colheita seletiva por floração, respeitando o tempo de cada colmeia.",
    imagem:
      "https://images.unsplash.com/photo-1568526381923-caf3fd520382?q=80&w=900&auto=format&fit=crop",
    produtos: [
      { nome: "Mel silvestre", categoria: "mel", floracao: "silvestre", embalagens: ["Bisnaga 250 g", "Pote 500 g", "Pote 1 kg"] },
      { nome: "Mel em favo", categoria: "favo", embalagens: ["Caixinha 300 g"], nota: "Pedaço do quadro, do jeito que sai da colmeia.", sazonal: true },
      { nome: "Extrato de própolis", categoria: "propolis", embalagens: ["Frasco 30 ml"] },
      { nome: "Pólen apícola desidratado", categoria: "polen", embalagens: ["Pote 100 g"] },
      { nome: "Vela de cera pura", categoria: "cera", embalagens: ["Unidade"], nota: "Enrolada à mão com lâmina de cera do próprio apiário." },
    ],
  },
  {
    nome: "Apiário Ouro Verde",
    local: "Fazenda Esperança",
    cidade: "Cabo Verde/MG",
    floracao: "eucalipto",
    desde: "Produção familiar",
    desc: "Apiários distribuídos entre mata nativa preservada e áreas de cultivo.",
    imagem:
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?q=80&w=900&auto=format&fit=crop",
    produtos: [
      { nome: "Mel de eucalipto", categoria: "mel", floracao: "eucalipto", embalagens: ["Bisnaga 250 g", "Pote 500 g"] },
      { nome: "Mel silvestre", categoria: "mel", floracao: "silvestre", embalagens: ["Pote 500 g"] },
      { nome: "Extrato de própolis", categoria: "propolis", embalagens: ["Frasco 30 ml"] },
      { nome: "Cera bruta", categoria: "cera", embalagens: ["Barra 500 g"], nota: "Para artesanato, velas e cosméticos." },
      { nome: "Sabonete de mel e própolis", categoria: "derivados", embalagens: ["Unidade 90 g"] },
    ],
  },
  {
    nome: "João Batista & Filhos",
    local: "Sítio Recanto",
    cidade: "Botelhos/MG",
    floracao: "laranjeira",
    desde: "Mais de uma década",
    desc: "Mel silvestre e de florada de eucalipto, com apiários fixos e manejo passado de pai para filho.",
    imagem:
      "https://images.unsplash.com/photo-1471943311424-646960669fbc?q=80&w=900&auto=format&fit=crop",
    produtos: [
      { nome: "Mel de laranjeira", categoria: "mel", floracao: "laranjeira", embalagens: ["Bisnaga 250 g", "Pote 500 g", "Pote 1 kg"] },
      { nome: "Mel silvestre", categoria: "mel", floracao: "silvestre", embalagens: ["Pote 500 g"] },
      { nome: "Mel cremoso", categoria: "mel", floracao: "laranjeira", embalagens: ["Pote 300 g"], nota: "Cristalizado de forma controlada, fica macio como manteiga." },
      { nome: "Mel em favo", categoria: "favo", embalagens: ["Caixinha 300 g"], sazonal: true },
      { nome: "Hidromel artesanal", categoria: "derivados", embalagens: ["Garrafa 500 ml"] },
    ],
  },
];

export const APIARIOS = [
  { nome: "Família Dias", local: "Distrito de São Bartolomeu", lat: -21.4385, lon: -46.4012, floracao: "silvestre" },
  { nome: "Apiário Serra dos Lemes", local: "Serra dos Lemes", lat: -21.452, lon: -46.335, floracao: "eucalipto" },
  { nome: "João Batista & Filhos", local: "Bairro Córrego do Ouro", lat: -21.511, lon: -46.368, floracao: "laranjeira" },
  { nome: "Reserva Alto da Serra", local: "Mata do Cedro", lat: -21.485, lon: -46.415, floracao: "cipo-uva" },
];
