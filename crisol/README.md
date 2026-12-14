# Crisol — landing page

Landing de presentación para Crisol, preparada para publicarse dentro del proyecto GitHub Pages como `/crisol/`.

## Contenido

- `index.html`: estructura, textos, SEO básico y llamadas a WhatsApp.
- `styles.css`: sistema visual adaptable para celular, tableta y escritorio.
- `assets/crisol-hero.png`: fotografía original de campaña generada para esta página.
- `assets/joyeria-18k.png`: imagen de campaña ilustrativa para joyería personalizada.
- `assets/oro-24k.png`: imagen de campaña ilustrativa para oro puro.
- `assets/crisol-mark.svg`: favicon de la marca.

Las imágenes generadas son ilustrativas y no representan inventario, certificaciones ni especificaciones de producto. La página distingue la joyería personalizada en oro de 18 quilates del oro puro de 24 quilates para joyeros y como alternativa de inversión. No muestra precios ni ofrece compra en línea.

## Conexión propuesta

Al publicar estos archivos en `main` bajo `crisol/`, la landing quedará en:

`https://martinzuleta.github.io/martinzuleta/crisol/`

En `script.js` del portal personal, el enlace de Crisol se configurará así:

```js
businesses: {
  martextiles: '',
  telas: '',
  crisol: 'https://martinzuleta.github.io/martinzuleta/crisol/'
}
```

El botón de WhatsApp usa el número que Martín confirmó: `3015476628`.
