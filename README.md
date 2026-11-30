# Arquivo de redirecionamento de serviços e automações.


## App no celular (PWA)

O repositório inteiro é um app instalável (Android: Chrome › ⋮ › Instalar app). Arquivos: `manifest.webmanifest`, `sw.js` e `icons/`.
Qualquer página `.html` neste repositório já abre dentro do app e funciona sem internet depois de visitada.

**Toda tela nova deve levar estas linhas logo abaixo de `<meta name="viewport" ...>`:**

```html
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#18181b">
<link rel="icon" type="image/png" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Automações TRC">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
<script>if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));</script>
```

E um card no `APPS` do `main.html` apontando para ela.
