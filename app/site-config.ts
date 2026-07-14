export const siteConfig = {
  // HERO: escolha "image" ou "video".
  hero: {
    mode: "video" as "image" | "video",
    image: "/wedding-hero.jpeg",
    video: "/pre-wedding.mp4",
  },

  // Música oficial do YouTube. Use somente o código depois de "v=".
  musicVideoId: "2rn-vMbFglI",

  // Cole o endereço completo do seu site de presentes entre as aspas.
  giftListUrl: "https://lista-presentes-sn.netlify.app/",

  // Fotos usadas na seção que conta a história do casal.
  storyPhotos: ["/gallery-a.jpeg", "/gallery-b.jpeg"],

  // Fotos que passam automaticamente na imagem principal.
  carouselPhotos: [
    { src: "/c1.jpeg", label: "Samuel e Nicole" },
    { src: "/c2.jpeg", label: "Ensaio do casal" },
    { src: "/c3.jpeg", label: "S & N" },
    { src: "/c4.jpeg", label: "O Lugar do nosso sim" },
    { src: "/c5.jpeg", label: "Nossas primeiras fotos" },
    { src: "/c6.jpeg", label: "Nós" },
    { src: "/c7.jpeg", label: "Pra sempre!" },
  ],


  // Fotos pequenas que ficam sempre visíveis abaixo do carrossel.
  fixedGalleryPhotos: [
    { src: "/p1.jpeg", label: "Momento 1" },
    { src: "/p2.jpeg", label: "Momento 2" },
    { src: "/p3.jpeg", label: "Momento 3" },
    { src: "/p4.jpeg", label: "Momento 4" },
    { src: "/p5.jpeg", label: "Momento 5" },
    { src: "/p6.jpeg", label: "Momento 6" },
  ],

  // Fotografia do local da cerimônia.
  venueImage: "/rececpcao.png",
};
