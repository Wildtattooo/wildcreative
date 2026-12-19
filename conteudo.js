/* =====================================================================
   WILD · CONTEÚDO DO SITE
   ---------------------------------------------------------------------
   É AQUI que mudas os textos, contactos, serviços e projetos.
   Não precisas de mexer em mais nenhum ficheiro.

   Regras simples:
   • Muda só o que está entre aspas "assim".
   • Cada bloco { ... } termina com uma vírgula , antes do seguinte.
   • Imagens: põe o ficheiro na pasta  imagens/projetos/
     e escreve aqui o caminho, ex.: "imagens/projetos/cf-loja-1.jpg"
   • Para esconder um projeto sem o apagar: mostrar: false
   ===================================================================== */

window.CONTEUDO = {

  /* ---------- CONTACTOS ---------- */
  contactos: {
    email: "kellycarolina4615@gmail.com",
    // ✏️ ALTERAR: número com 351 à frente, sem espaços nem +  (ex.: "351912345678")
    whatsapp: "351XXXXXXXXX",
    mensagemWhatsapp: "Olá WILD, gostava de falar sobre um projeto.",
    // ✏️ ALTERAR: links completos das tuas páginas
    instagram: "",
    facebook: "",
    localidade: "Amarante, Portugal"
  },

  /* ---------- TOPO ---------- */
  topo: {
    etiqueta: "Estúdio de design gráfico · Amarante",
    frase: "Damos imagem às marcas no ecrã e no papel.",
    detalhe: "Design gráfico, redes sociais, websites, lojas online e impressão. Uma só equipa, do logótipo ao site."
  },

  /* ---------- SOBRE ---------- */
  sobre: {
    titulo: "Design com personalidade, feito para vender.",
    texto: "A WILD é o meu estúdio. Há 5 anos que ajudo marcas a comunicar com clareza: crio a identidade, faço a gestão das redes sociais, construo sites e lojas online e trato da impressão até ao produto final.",
    numeros: [
      { valor: "5", legenda: "anos de experiência" },
      { valor: "4", legenda: "áreas de serviço" },
      { valor: "100%", legenda: "feito à medida" }
    ]
  },

  /* ---------- SERVIÇOS ----------
     cor: "preto", "branco", "bege" ou "areia" (bege mais escuro)            */
  servicos: [
    { titulo: "Design gráfico", texto: "Logótipos, identidade visual e todos os materiais da marca.", cor: "preto", icone: "ph-pen-nib" },
    { titulo: "Redes sociais",  texto: "Planeamento, criação de conteúdo e publicação, com uma imagem coerente.", cor: "branco", icone: "ph-instagram-logo" },
    { titulo: "Websites e lojas online", texto: "Sites e lojas rápidos, bonitos e fáceis de usar no telemóvel.", cor: "areia", icone: "ph-browser" },
    { titulo: "Impressão", texto: "Da preparação dos ficheiros ao material impresso na tua mão.", cor: "bege", icone: "ph-printer" }
  ],

  /* ---------- PROJETOS ----------
     categoria: "Redes sociais", "Lojas online", "Websites" ou "Design"
     capa:     imagem principal do cartão
     imagens:  mais imagens que aparecem ao abrir o projeto
     link:     endereço do site/loja (deixa "" se não houver)
     cor:      cor do cartão enquanto não há imagem (preto, branco, bege ou areia)                     */
  projetos: [
    {
      titulo: "CF Flores & Personalizados",
      categoria: "Lojas online",
      descricao: "Loja online nos CTT para um negócio de flores e artigos personalizados em Felgueiras: identidade, cores e montagem da loja.",
      etiquetas: ["Loja CTT", "Identidade", "E-commerce"],
      capa: "",
      imagens: [],
      link: "",
      cor: "branco",
      mostrar: true
    },
    {
      titulo: "Gestão de redes sociais",
      categoria: "Redes sociais",
      descricao: "Publicações e carrosséis para Instagram e Facebook, com linha gráfica própria para cada marca.",
      etiquetas: ["Instagram", "Carrosséis", "Conteúdo"],
      capa: "",
      imagens: [],
      link: "",
      cor: "preto",
      mostrar: true
    },
    {
      titulo: "Website — em breve",
      categoria: "Websites",
      descricao: "Substitui pelo primeiro site que fizeste.",
      etiquetas: ["Website"],
      capa: "",
      imagens: [],
      link: "",
      cor: "areia",
      mostrar: true
    },
    {
      titulo: "Website — em breve",
      categoria: "Websites",
      descricao: "Substitui pelo segundo site que fizeste.",
      etiquetas: ["Website"],
      capa: "",
      imagens: [],
      link: "",
      cor: "bege",
      mostrar: true
    }
  ],

  /* ---------- FERRAMENTAS (faixa em movimento) ---------- */
  ferramentas: ["Photoshop", "Illustrator", "Lightroom", "Procreate", "Canva", "CapCut", "Figma", "Notion", "GitHub", "VS Code"]
};
