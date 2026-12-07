# ChibiGotchi

Mascota pixel-art chibi animada en SVG + CSS puro para perfiles de GitHub, con **4 carcasas retro/tech**, **frases multi-idioma editables** y **estados automáticos según tus commits**.

<p align="center">
  <img src="./assets/pocket-happy-es.svg" alt="ChibiGotchi Pocket" width="220" />
  <img src="./assets/pager-happy-es.svg" alt="ChibiGotchi Cyber-Pager" width="210" />
  <img src="./assets/cyberdeck-sleepy-es.svg" alt="ChibiGotchi Cyber-Deck" width="210" />
  <img src="./assets/pixelos-angry-es.svg" alt="ChibiGotchi Pixel-OS" width="215" />
</p>

## Características

- **SVG + CSS puro** — funciona directamente en cualquier `README.md` de GitHub sin JavaScript ni servidores externos.
- **4 carcasas a elegir** — `pocket`, `pager`, `cyberdeck` y `pixelos`.
- **3 estados según tus commits**:
  - `happy` (commits en los últimos 2 días): animada, saludando y saltando con chispas.
  - `sleepy` (3 a 6 días sin actividad): acurrucada durmiendo con respiración suave.
  - `angry` (7+ días sin actividad): enfadada reclamando un push.
- **Idiomas y frases personalizables** — edita `locales/es.json`, `locales/en.json` o añade tu propio idioma.

## Uso rápido (1 línea en tu README)

Si quieres incrustar directamente cualquiera de las variantes pregeneradas:

```html
<img src="https://raw.githubusercontent.com/KamiKeys/ChibiGotchi/main/assets/pocket-happy-es.svg" alt="ChibiGotchi" />
```

Cambia `pocket` por `pager`, `cyberdeck` o `pixelos`, `happy` por `sleepy` o `angry`, y `es` por `en`.

## Modo dinámico con tus commits (GitHub Action)

1. Haz fork o copia `src/`, `sprites/`, `locales/` y `.github/workflows/update-pet.yml` en el repo de tu perfil (`tu-usuario/tu-usuario`).
2. Ajusta en `.github/workflows/update-pet.yml` tus variables favoritas:
   - `GOTCHI_DEVICE`: `pocket` | `pager` | `cyberdeck` | `pixelos`
   - `GOTCHI_LANG`: `es` | `en` (o cualquier archivo JSON que añadas en `locales/`)
3. Activa permisos de escritura en *Settings → Actions → General → Workflow permissions → Read and write permissions*.
4. *(Opcional)* Para que cuenten también tus commits privados sin exponer nombres de repos ni código, activa *Settings → Profile → Contributions & Activity → Include private contributions on my profile*.
5. Añade `<img src="./assets/chibi-gotchi.svg" alt="ChibiGotchi" />` a tu `README.md`.

## Personalizar frases o generar en local

Requiere Node.js 18+ y cero dependencias externas:

```bash
npm run build
```

Edita las frases en `locales/es.json` o `locales/en.json` (o añade un archivo nuevo como `locales/ja.json`) y ejecuta `npm run build` para regenerar todos los SVGs en `assets/`.

## Licencia y autoría

Distribuido bajo la [Licencia MIT](./LICENSE) — totalmente libre para la comunidad, manteniendo la mención de autoría a **Javier Amado ([@KamiKeys](https://github.com/KamiKeys))**.
