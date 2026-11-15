# Hathor

Aplicación web de comercio electrónico desarrollada en PHP. Incluye gestión de usuarios, tiendas, catálogo de productos, inventario, carrito, pedidos, ventas, favoritos, comentarios, preguntas, mensajería y notificaciones.

## Uso académico y confidencialidad

Este proyecto fue desarrollado como parte de una tesis de grado. El formato institucional diligenciado autoriza ciertos usos de los documentos que enumera para el Repositorio Institucional; no enumera el código fuente de esta aplicación. Por tanto, este repositorio contiene código y debe mantenerse privado. No se autoriza aquí su distribución pública ni su reutilización por terceros. El acceso debe limitarse al autor y a las personas autorizadas por el autor y la institución académica.

No publiques este código, una copia, capturas con información sensible ni artefactos derivados en repositorios públicos o sitios de distribución. Antes de compartir acceso privado con asesores o evaluadores, confirma que las reglas de la institución y los acuerdos del proyecto lo permiten. Si se contempla publicar el código, solicita aclaración escrita a la universidad sobre el alcance de la autorización del formato institucional. Este aviso documenta la intención del autor; no sustituye una revisión de titularidad o asesoría institucional. No se incluye una licencia de código abierto.

## Tecnologías

- PHP y PDO.
- MySQL.
- JavaScript, jQuery, HTML y CSS.
- Bootstrap 4 y AdminLTE.
- Composer para dependencias PHP.
- PHPMailer para correo, `verot/class.upload.php` para carga de archivos y `vlucas/phpdotenv` para variables de entorno.

La interfaz también usa DataTables, Chart.js, Select2, SweetAlert2, Toastr y Moment.js.

## Requisitos

- Windows con XAMPP (o un entorno equivalente con Apache, PHP y MySQL).
- PHP con la extensión `pdo_mysql` habilitada.
- Composer instalado y disponible en PowerShell.
- Una base MySQL llamada `hathor` con el esquema de la aplicación.

> El repositorio debe incluir un volcado o migraciones del esquema de la base de datos para que otras personas puedan crearla. No se encontró un archivo SQL de esquema en el proyecto actual.

## Instalación local con XAMPP

1. Obtén acceso al repositorio privado y clónalo en `C:\xampp\htdocs\Hathor`.
2. Desde esa carpeta instala las dependencias:

   ```powershell
   composer install
   ```

3. Copia `.env.example` a `.env` y configura los valores locales. No subas `.env` al repositorio.

   ```powershell
   Copy-Item .env.example .env
   ```

4. Crea la base `hathor` en MySQL e importa el esquema de base de datos del proyecto.
5. Inicia Apache y MySQL desde XAMPP.
6. Abre [http://localhost/Hathor/](http://localhost/Hathor/).

## Variables de entorno

La conexión a MySQL y el envío de correo usan variables cargadas desde `.env` por `vlucas/phpdotenv`:

| Variable | Descripción |
| --- | --- |
| `HATHOR_DB_HOST` | Servidor MySQL, normalmente `localhost` en XAMPP. |
| `HATHOR_DB_NAME` | Nombre de la base de datos. |
| `HATHOR_DB_PORT` | Puerto MySQL, normalmente `3306`. |
| `HATHOR_DB_CHARSET` | Codificación de conexión, normalmente `utf8mb4`. |
| `HATHOR_DB_USER` | Usuario MySQL de la aplicación. |
| `HATHOR_DB_PASSWORD` | Contraseña de ese usuario. |
| `HATHOR_SMTP_HOST` | Servidor SMTP; para Gmail, `smtp.gmail.com`. |
| `HATHOR_SMTP_PORT` | Puerto SMTP, `465` con SSL o `587` con TLS. |
| `HATHOR_SMTP_ENCRYPTION` | `ssl` o `tls`, según el puerto. |
| `HATHOR_SMTP_USER` | Cuenta de correo que autentica el envío. |
| `HATHOR_SMTP_PASSWORD` | Contraseña de aplicación SMTP; no uses la contraseña normal de Gmail. |
| `HATHOR_SMTP_FROM` | Dirección remitente; puede ser la misma cuenta SMTP. |
| `HATHOR_SMTP_FROM_NAME` | Nombre visible del remitente. |

En desarrollo, copia `.env.example` a `.env` y completa las variables. Para Gmail, usa una contraseña de aplicación si la cuenta permite ese método; actívala tras habilitar la verificación en dos pasos. En producción configura los secretos en el entorno del servidor o fuera del directorio público. El `.htaccess` también bloquea el acceso web a los archivos `.env` cuando Apache permite estas reglas.

## Funciones por perfil

- **Cliente:** consulta productos, gestiona favoritos y carrito, registra compras, califica y comenta productos, hace preguntas y revisa notificaciones.
- **Bodeguero:** administra marcas y productos del inventario.
- **Vendedor:** publica productos del inventario en el catálogo, actualiza tallas e imágenes, y gestiona pedidos.
- **Administrador:** administra empleados, consulta inventario y revisa reportes de ventas, clientes y productos.
- **Usuarios internos:** usan la mensajería de la plataforma para comunicarse.

## Estructura del proyecto

```text
Controlador/   Controladores y acciones HTTP
Modelo/        Acceso a datos y lógica de dominio
Vista/         Páginas y componentes de interfaz
Recursos/      CSS, JavaScript, imágenes, configuración y archivos generados
index.php      Página de inicio
index.js       Interacciones de la página de inicio
```

## Base de datos

Las capturas del modelo entidad-relación compartidas documentan estas tablas, agrupadas por área:

- **Usuarios y perfil:** `usuario`, `tipo_usuario`, `direcciones`, `municipios`, `departamentos`.
- **Catálogo y tiendas:** `producto`, `marca`, `producto_tienda`, `tienda`, `imagenes`, `caracteristica`, `comentarios`, `categorias`, `subcategorias`, `producto_subcategoria`.
- **Interacción:** `favoritos`, `preguntas`, `respuestas`.
- **Mensajes y avisos:** `mensaje`, `destino`, `notificaciones`.
- **Auditoría:** `historial`, `tipo_historial`, `modulo`.
- **Solicitudes:** `solicitud_marca`.

El código también consulta otras tablas no visibles en esas capturas, incluidas `carrito`, `pedidos`, `ventas`, `tallas`, `empleados`, `tokens` y `solicitud_producto`. La lista de tablas usada por el código no debe tomarse como sustituto de un esquema SQL.

### Diferencias por verificar entre el diagrama y el código

Antes de generar un volcado SQL o afirmar que el diagrama corresponde a la base actual, compara estas definiciones con la base de datos ejecutable. En las capturas, `imagenes` y `caracteristica` muestran una columna `id_producto`, mientras que sus modelos PHP filtran e insertan usando `id_producto_tienda`. La captura de `producto_subcategoria` muestra `id_producto` e `id_subcategoria`; el modelo usa `id_producto_tienda`, `id_subcategoria` e `id_categoria`. Esto puede indicar que las capturas pertenecen a una versión distinta del esquema o que el código y la base requieren sincronización.

El esquema SQL no está incluido actualmente. Para que otras personas autorizadas puedan instalar el proyecto, añade un volcado o migraciones reconciliados con la versión real de la base, sin datos personales ni credenciales.

Los datos reales de usuarios, credenciales, comprobantes, facturas, imágenes privadas y otros datos personales no deben incluirse en el repositorio. `.gitignore` excluye `.env`, dependencias instaladas y archivos generados en las carpetas de facturas, avatares, comprobantes y guías; conserva únicamente las imágenes predeterminadas indicadas en sus reglas. Revisa también el resto de los archivos e imágenes antes de cada commit. Comparte únicamente datos de prueba anonimizados cuando sean necesarios y estén autorizados.
