# dusantatransky.sk

Osobný web Dušana Tatranského o marketingu, kreativite a AI workshopoch.

Živý web: https://www.dusantatransky.sk

![Úvodná obrazovka webu dusantatransky.sk](docs/screenshot.jpg)

## Stack

- Gatsby 2, React 16, styled-components
- Node 14, Yarn 1
- Hosting: Cloudflare Workers (statické súbory), Cloudflare Web Analytics bez cookies

## Lokálne spustenie

Potrebujete Node 14 (verzia je v `.node-version`) a Yarn 1.

```bash
yarn install --ignore-engines
yarn develop
```

Web beží na http://localhost:8000. Produkčný build: `yarn build`, náhľad buildu: `yarn serve`.
Nasadenie na web: `bash scripts/deploy.sh` (podrobnosti v `CLAUDE.md`).

## Štruktúra

```
src/pages/        stránky (/, /workshopy, /wrapped, 404)
src/components/   sekcie a komponenty, texty homepage sú v layout.js
src/data/         odkazy, najbližšie akcie, obsah /wrapped
static/           súbory kopírované na web bez úprav (_redirects, _headers, PDF, OG obrázky)
```

## Licencia

Kód je pod licenciou MIT (pozri `LICENSE`). Texty, fotografie, logá a ostatný obsah webu
sú © Dušan Tatranský, všetky práva vyhradené.
