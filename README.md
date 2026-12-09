# Site do Orion

Site de download do [Orion AI Assistant](https://github.com/Kaneki0710/Orion-AI-Assistant), publicado em **https://kaneki0710.github.io**.

- `index.html` e `style.css`: a página. O botão de baixar busca sozinho o instalador da versão mais nova no GitHub.
- `privacidade.html`: política de privacidade (o AdSense exige).
- `anuncios.js`: anúncios do Google AdSense.

## Ligar os anúncios

1. Peça a aprovação do site `kaneki0710.github.io` no [Google AdSense](https://adsense.google.com).
2. Coloque o seu ID (`ca-pub-…`) em `ADSENSE_ID`, dentro de `anuncios.js`.
3. Crie 2 blocos de anúncio no painel e troque `data-slot="1111111111"` e `data-slot="2222222222"` no `index.html` pelos IDs deles.
4. Crie um arquivo `ads.txt` aqui na raiz com a linha que o AdSense mostrar (algo como `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
