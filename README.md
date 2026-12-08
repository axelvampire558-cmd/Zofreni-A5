# Zofreni'A — starter web + Android

Starter de interfaz para la red social Zofreni'A. Incluye:
- Interfaz responsive con tema oscuro y morado.
- Feed de demostración y creación de publicaciones locales.
- Navegación inicial: Inicio, Explorar, Comunidad, Notificaciones y Perfil.
- Configuración PWA con Vite PWA.
- Configuración base de Capacitor para generar el proyecto Android.

## Requisitos
- Node.js 20 o superior recomendado
- npm
- Para Android: Android Studio y Android SDK

## Ejecutar en desarrollo
```bash
npm install
npm run dev
```
Abre la dirección local que indique Vite.

## Crear compilación web
```bash
npm run build
npm run preview
```

## Preparar Android
```bash
npm install
npx cap add android
npm run android:sync
npm run android:open
```
El último comando abre el proyecto en Android Studio. Desde allí puedes compilar y probar el APK.

## Importante: estado actual
Esta entrega es un **prototipo frontend**. Las publicaciones se guardan únicamente en el estado de la página y los botones de carga, seguimiento, mensajes y pagos muestran avisos de demostración. Todavía no existe una base de datos, autenticación real, almacenamiento remoto ni cobros.

## Próxima etapa recomendada
1. Crear el proyecto Supabase y las tablas de perfiles, publicaciones, seguidores, bloqueos y reportes.
2. Configurar inicio de sesión Google con OAuth y políticas de acceso.
3. Conectar Supabase Storage para imágenes, videos y documentos con límites de tamaño y tipos permitidos.
4. Implementar controles de privacidad, bloqueo, reportes y moderación.
5. Integrar PayPal mediante un servidor/backend; nunca guardar secretos de PayPal en el frontend.

## Seguridad y comunidad
Zofreni'A debe aplicar controles de edad y medidas contra contenido ilegal, explotación, amenazas y acoso. Los contenidos adultos, si se incorporan en el futuro, requieren una arquitectura de edad y cumplimiento legal apropiada; no deben mostrarse a menores ni tratarse como contenido sin límites.
