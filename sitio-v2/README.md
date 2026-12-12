# Sitio armexcapital.com — v2 (fuente)

Next.js con exportación estática. Cloudflare Pages publica la carpeta `Yael-Programacion-ArmexWeb/public/` del repo.

## Actualizar el sitio
```bash
cd sitio-v2
npm install
npm run build                     # genera out/
cp -R out/. ../Yael-Programacion-ArmexWeb/public/
```
Luego commit y push. Cloudflare publica solo.

## No romper
- `public/verificar/` y la regla `/verificar/:token` en `public/_redirects` (QR de contratos).
- `public/equipo/*` (tarjetas digitales), `formato-arco.html`, `admin.html`, `generar-qr.html`, `email-banner.png`.
