# Pato Joga · Media kit (site)

Site do media kit do Pato Joga, feito com React, Vite e Motion (animações).

## Rodar no computador

```powershell
npm install
npm run dev
```

Abra http://localhost:5173.

## Gerar a versão para publicar

```powershell
npm run build
```

Os arquivos prontos ficam na pasta `dist`. Dá para subir essa pasta em qualquer hospedagem de site estático (Vercel, Netlify, GitHub Pages).

## Atualizar números e textos

Todo o conteúdo fica em `src/data.ts`: seguidores, métricas de cada rede, eventos, formatos e contato. Edite lá e o site atualiza sozinho.

As fotos ficam em `public/img`. Para trocar uma foto, substitua o arquivo mantendo o mesmo nome.
