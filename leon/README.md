# Invitación web · Primer cumpleaños de León

Experiencia mobile-first con escenas narrativas, recursos visuales incluidos, confirmación por WhatsApp y formulario conectado mediante Netlify Functions + Google Apps Script + Google Sheets.

## 1. Estructura

- `index.html`: escenas y contenido.
- `css/styles.css`: diseño responsive y animaciones.
- `js/config.js`: datos del evento y **nombres exactos** de las imágenes entregadas.
- `js/animations.js`: aparición progresiva y respeto de `prefers-reduced-motion`.
- `js/app.js`: enlaces, foto, WhatsApp y formulario.
- `assets/images/`: imágenes del ZIP original, sin renombrar.
- `netlify/functions/confirmar.js`: proxy seguro hacia Apps Script.
- `apps-script/Code.gs`: endpoint y creación de la planilla.

El archivo `assets/images/leon-foto.webp` es un placeholder gráfico, no una foto real. Reemplazalo por la fotografía real de León conservando exactamente ese nombre.

## 2. Datos del evento

Los datos visibles y los nombres de imágenes se centralizan en `js/config.js`. Para cambiar teléfonos, fecha, lugar, enlaces o mensajes, editá ese archivo.

## 3. Crear la planilla y configurar Apps Script

1. Entrá a [Google Apps Script](https://script.google.com/) y creá un proyecto independiente.
2. Copiá el contenido de `apps-script/Code.gs` en el editor.
3. En **Configuración del proyecto > Propiedades del script**, agregá:
   - `API_SHARED_SECRET`: una cadena aleatoria larga y privada.
4. Guardá y ejecutá `setupSpreadsheet()` desde el editor. Aceptá los permisos solicitados.
5. En el registro de ejecución buscá la URL de la planilla creada. La función guarda su ID automáticamente en `SPREADSHEET_ID`.
6. Verificá que existan las pestañas `CONFIRMACIONES`, `DASHBOARD`, `COMPRAS Y PREPARATIVOS` y `CONFIGURACIÓN`.
7. Desplegá como **Aplicación web**: ejecutar como tu cuenta; acceso para cualquier usuario (la función valida el secreto compartido). Copiá la URL terminada en `/exec`.
8. No compartas la planilla públicamente. Conservá el secreto en propiedades del script y en variables privadas de Netlify.

`setupSpreadsheet()` conserva los registros de confirmaciones si la pestaña ya existe; vuelve a crear/actualizar el dashboard y configuración. Ejecutala con cuidado porque esas dos pestañas se regeneran.

## 4. Configurar Netlify

1. Subí la carpeta del proyecto a un repositorio Git o arrastrala a Netlify.
2. En Netlify, configurá las variables de entorno:
   - `APPS_SCRIPT_URL`: URL `/exec` del Web App.
   - `API_SHARED_SECRET`: exactamente el mismo secreto configurado en Apps Script.
3. Volvé a desplegar el sitio para que la Function tome las variables.
4. La Function se publica en `/.netlify/functions/confirmar`; también se define el alias `/api/confirmar`.

Para probar localmente, instalá Netlify CLI y ejecutá `netlify dev` desde la carpeta del proyecto.

## 5. Pruebas

- Abrí la web en celular o emulación responsive y recorré todas las escenas.
- Revisá las imágenes incluidas. La fotografía real solo aparecerá cuando agregues `assets/images/leon-foto.webp`.
- Probá el botón de Google Maps y ambos enlaces de WhatsApp.
- Abrí el formulario, enviá datos válidos y verificá la fila en `CONFIRMACIONES`.
- Probá cantidades negativas, decimales y cero personas: deben rechazarse.
- Revisá las fórmulas del dashboard después de registrar una confirmación.
- Comprobá que la planilla no esté compartida públicamente.

**Estado de pruebas:** el paquete se generó con los archivos y recursos indicados, pero no se ha desplegado en tus cuentas de Google/Netlify. Por lo tanto, la integración remota y el registro real deben verificarse siguiendo estos pasos.

## 6. Consideraciones

- WhatsApp abre un mensaje precompletado y editable. Esas confirmaciones deben cargarse manualmente en Sheets.
- El formulario web registra automáticamente las confirmaciones.
- No se usa `no-cors`, no hay acceso del navegador a Sheets y el secreto no se expone al frontend.
- Para una publicación pública, verificá que contás con los derechos/permisos necesarios para utilizar las imágenes de personajes incluidas en el material que proporcionaste.
- La invitación no muestra dirección física ni afirma que haya guardavidas.

## Rediseño cinematográfico
- Prólogo guiado por scroll (`#prologo`): portada con cartel colgante → destello de luz → atardecer con nubes, acacias y pasto → "El reino está de festejo" / "¡Y vos estás invitado!".
- Escenas siguientes: melena de león con foto, fecha con sol y arco horario, montaje con planos de cámara, pileta, familia y gran final.
- Todo el texto del evento sale de `js/config.js` (se agregaron weekday, day, month, year y timeLong; se quitaron las dos imágenes que ya no están en assets/images).
- `prefers-reduced-motion` muestra una versión estática sin animaciones.
- Vista local: en esta carpeta, `python3 -m http.server 8000` y abrir http://localhost:8000
