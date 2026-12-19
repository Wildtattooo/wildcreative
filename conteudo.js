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
    // número com 351 à frente, sem espaços nem +
    whatsapp: "351912886085",
    mensagemWhatsapp: "Olá WILD, gostava de falar sobre um projeto.",
    // links completos das tuas páginas (deixa "" para esconder o botão)
    instagram: "https://www.instagram.com/wildesign.pt/",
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

  /* ---------- COMO TRABALHO (4 passos) ---------- */
  processo: {
    titulo: "Do primeiro olá ao produto final",
    passos: [
      { titulo: "Conversa", texto: "Falamos por WhatsApp ou email sobre a tua marca, o que precisas e para quando." },
      { titulo: "Proposta", texto: "Envio um orçamento por escrito com o que está incluído, prazos e revisões. Começamos com a tua aceitação e o sinal." },
      { titulo: "Criação", texto: "Desenho e mostro-te as propostas. Ajustamos juntos, dentro das revisões incluídas, até ficar como queres." },
      { titulo: "Entrega", texto: "Depois da tua aprovação, recebes os ficheiros finais, o site no ar ou o material impresso na mão." }
    ]
  },

  /* ---------- PROJETOS ----------
     categoria: "Redes sociais", "Lojas online", "Websites" ou "Design"
     capa:     imagem principal do cartão
     imagens:  mais imagens que aparecem ao abrir o projeto
     link:     endereço do site/loja (deixa "" se não houver)
     cor:      cor do cartão enquanto não há imagem (preto, branco, bege ou areia)                     */
  projetos: [
    {
      titulo: "Paulo Alves Terapias — Redes sociais",
      categoria: "Redes sociais",
      descricao: "Gestão de Instagram e Facebook para um espaço de terapias holísticas e autoconhecimento: publicações sobre bem-estar emocional, limites, autoestima e meditação, com uma linha gráfica calma e acolhedora.",
      etiquetas: ["Instagram", "Facebook", "Publicações", "Bem-estar"],
      capa: "imagens/projetos/paulo-alves-capa-redes.jpg",
      imagens: [
        "imagens/projetos/paulo-alves-01-sobrecarga-emocional.jpg",
        "imagens/projetos/paulo-alves-02-limites-pessoais.jpg",
        "imagens/projetos/paulo-alves-03-quer-mudar.jpg",
        "imagens/projetos/paulo-alves-04-autocritica-amor-proprio.jpg",
        "imagens/projetos/paulo-alves-05-cigarro.jpg",
        "imagens/projetos/paulo-alves-06-respeitar-limites.jpg",
        "imagens/projetos/paulo-alves-07-meditacao-guiada.jpg"
      ],
      link: "",
      cor: "preto",
      mostrar: true
    },
    {
      titulo: "CF Flores & Personalizados",
      categoria: "Lojas online",
      descricao: "Loja online nos CTT para um negócio de flores e artigos personalizados em Felgueiras. Em construção.",
      etiquetas: ["Loja CTT", "E-commerce", "Em construção"],
      capa: "",
      imagens: [],
      // quando a loja estiver pronta: link: "https://cf-personalizados.lojasonlinectt.pt",
      link: "",
      cor: "bege",
      mostrar: true
    },
    {
      titulo: "MT Mobiliário",
      categoria: "Websites",
      descricao: "Website para uma carpintaria de mobiliário por medida: portfólio de obras, sobre nós, contactos e pedido de orçamento.",
      etiquetas: ["Website", "Portfólio", "Orçamentos"],
      capa: "imagens/projetos/site-mt-mobiliario.jpg",
      imagens: [],
      link: "https://mtmobiliario.com",
      cor: "areia",
      mostrar: true
    },
    {
      titulo: "Paulo Alves Terapias — Website",
      categoria: "Websites",
      descricao: "Website para terapias holísticas (Reiki, Hipnose, EFT e Regressão), com serviços, sobre, contactos e marcações.",
      etiquetas: ["Website", "Marcações", "Bem-estar"],
      capa: "imagens/projetos/site-paulo-alves-terapias.jpg",
      imagens: [],
      link: "https://pauloalvesterapias.pt",
      cor: "branco",
      mostrar: true
    },
    {
      titulo: "WILD — Website do estúdio",
      categoria: "Websites",
      descricao: "O site da própria WILD: a palavra WILD desenhada como num programa vetorial, forma 3D que segue o rato, faixas animadas, cartões e pósters em 3D e conteúdo fácil de atualizar.",
      etiquetas: ["Website", "3D", "Animação", "Portefólio"],
      capa: "imagens/projetos/site-wild-topo.jpg",
      imagens: [
        "imagens/projetos/site-wild-topo.jpg",
        "imagens/projetos/site-wild-impressao.jpg",
        "imagens/projetos/site-wild-telemovel.jpg"
      ],
      link: "https://www.wildcreative.pt",
      cor: "bege",
      mostrar: true
    }
  ],

  /* ---------- IMPRESSÃO ----------
     Enquanto não houver imagens, aparecem exemplos com a marca WILD.
     Cartões: põe a frente e o verso (ex.: "imagens/impressao/cartao-frente.jpg").
     Pósters: põe até 5 imagens na lista (ao alto, tipo A3/A2). A do meio fica à frente.              */
  impressao: {
    titulo: "Impressão que se sente na mão",
    texto: "Desenho, preparo os ficheiros para a gráfica e acompanho a impressão até ao produto final.",
    cartoes: {
      nome: "Cartões de visita",
      texto: "Cartões com acabamentos à escolha: papel texturado, mate, verniz ou cantos redondos. Na imagem: cartão da MT Mobiliário.",
      frente: "imagens/impressao/cartao-mt-frente.jpg",
      verso: "imagens/impressao/cartao-mt-verso.jpg"
    },
    posters: {
      nome: "Pósters",
      texto: "Pósters para eventos, montras e decoração, em vários tamanhos.",
      imagens: [
        "imagens/impressao/poster-flor-escura.jpg",
        "imagens/impressao/poster-mercado-flores.jpg",
        "imagens/impressao/poster-flamingo.jpg",
        "imagens/impressao/poster-caveira-van-gogh.jpg"
      ]
    },
    // Flyers: põe até 3 imagens (A5/A4). O primeiro fica por cima da pilha.
    flyers: {
      nome: "Flyers",
      texto: "Flyers para eventos, retiros, promoções e inaugurações, prontos a distribuir. Na imagem: retiro Respira & Renasce, da Paulo Alves Terapias.",
      imagens: [
        "imagens/impressao/flyer-respira-e-renasce.jpg"
      ]
    }
  },

  /* ---------- FERRAMENTAS (faixa em movimento) ---------- */
  ferramentas: ["Photoshop", "Illustrator", "Lightroom", "Procreate", "Canva", "CapCut", "Figma", "Notion", "GitHub", "VS Code"]
};
