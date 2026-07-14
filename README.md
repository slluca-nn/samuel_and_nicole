# Site de casamento — Samuel & Nicole

Site desenvolvido em Next.js, pronto para publicação na Vercel ou em outra hospedagem compatível com Node.js.

## Executar no computador

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:3000`.

## Publicar na Vercel

1. Envie esta pasta para um repositório no GitHub.
2. Importe o repositório na Vercel.
3. Mantenha as configurações automáticas do Next.js.
4. Clique em **Deploy**.

## Personalizações necessárias

Abra primeiro o arquivo `GUIA_PERSONALIZACAO.md`. As opções principais agora ficam centralizadas em `app/site-config.ts`.

Em `app/site-config.ts`:

- Insira o endereço do site de presentes em `GIFT_LIST_URL`.
- Para usar vídeo no hero, altere `HERO_MODE` para `"video"` e informe o arquivo em `HERO_VIDEO_URL`.
- O identificador da música está em `MUSIC_VIDEO_ID`.

Na pasta `public`:

- Substitua `wedding-hero.png` pela foto principal real.
- Substitua `gallery-a.png` pelas fotos do pré-wedding.
- Substitua `venue.png` pela fotografia real do Sítio Sonho Meu.
- Para usar vídeo, coloque o arquivo otimizado na pasta `public`, por exemplo `pre-wedding.mp4`.

As imagens incluídas são ilustrativas e devem ser trocadas pelas fotografias reais do casal antes da publicação definitiva.
