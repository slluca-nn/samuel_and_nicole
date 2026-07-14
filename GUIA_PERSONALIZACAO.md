# Guia de personalização — Samuel & Nicole

As principais alterações ficam no arquivo:

`app/site-config.ts`

As fotos e vídeos ficam na pasta:

`public`

## 1. Trocar a foto principal do hero

1. Coloque sua fotografia horizontal na pasta `public`.
2. Recomenda-se uma imagem com pelo menos 1920 × 1080 pixels.
3. Abra `app/site-config.ts`.
4. Em `hero.image`, informe o nome do arquivo:

```ts
hero: {
  mode: "image",
  image: "/foto-principal.jpg",
  video: "/pre-wedding.mp4",
},
```

## 2. Usar um vídeo no hero

1. Coloque o vídeo na pasta `public`.
2. Prefira MP4, horizontal, sem áudio e com tamanho reduzido.
3. Altere `mode` para `"video"`.
4. Informe o nome em `video`:

```ts
hero: {
  mode: "video",
  image: "/foto-de-reserva.jpg",
  video: "/pre-wedding.mp4",
},
```

A imagem continua sendo usada como capa enquanto o vídeo carrega.

## 3. Trocar as fotos que passam automaticamente

Edite `carouselPhotos`:

```ts
carouselPhotos: [
  { src: "/foto-01.jpg", label: "Nosso ensaio" },
  { src: "/foto-02.jpg", label: "Um dia especial" },
  { src: "/foto-03.jpg", label: "Samuel e Nicole" },
],
```

Você pode adicionar ou remover itens. Mantenha vírgula entre eles.

## 4. Trocar as fotos pequenas e fixas

Edite `fixedGalleryPhotos`:

```ts
fixedGalleryPhotos: [
  { src: "/foto-04.jpg", label: "Momento 1" },
  { src: "/foto-05.jpg", label: "Momento 2" },
  { src: "/foto-06.jpg", label: "Momento 3" },
],
```

Essas imagens permanecem visíveis abaixo do carrossel e são independentes das fotos que passam automaticamente.

## 5. Trocar as fotos da história do casal

Edite `storyPhotos`:

```ts
storyPhotos: ["/foto-vertical.jpg", "/foto-horizontal.jpg"],
```

## 6. Trocar a fotografia do local

Edite:

```ts
venueImage: "/sitio-sonho-meu.jpg",
```

## 7. Ativar a lista de presentes

Cole o endereço completo do seu outro site:

```ts
giftListUrl: "https://seusite.com/lista-de-presentes",
```

Enquanto estiver vazio, o botão aparece desativado.

## 8. Trocar a música

Abra o vídeo oficial no YouTube. Copie somente o código localizado depois de `v=`.

Exemplo de endereço:

`https://www.youtube.com/watch?v=CODIGO_DO_VIDEO`

Configuração:

```ts
musicVideoId: "CODIGO_DO_VIDEO",
```

O visitante precisa clicar em “Entrar e ouvir nossa música”, pois navegadores bloqueiam áudio antes da primeira interação.

## 9. Testar as alterações

No terminal:

```bash
npm run dev
```

Abra `http://localhost:3000`. Ao salvar um arquivo, o navegador deverá atualizar automaticamente.

## Cuidados com os nomes dos arquivos

- Evite espaços e acentos.
- Use nomes como `foto-01.jpg` ou `pre-wedding.mp4`.
- Sempre coloque `/` antes do nome na configuração.
- Mantenha todos os arquivos de mídia dentro de `public`.
