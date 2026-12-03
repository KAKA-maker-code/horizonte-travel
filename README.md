# Horizonte Travel

Agencia de viajes ficticia para el laboratorio de control de versiones de la UA3 (MF0493_3).

**Versión inicial:** v1.0.0

## Requisitos y ejecución

- Navegador moderno con JavaScript activado; editor de código para realizar cambios.
- No requiere PHP, MySQL, paquetes externos ni conexión a Internet para funcionar.
- Descomprime el ZIP y abre `index.html` en el navegador.
- Alternativamente, copia la carpeta a `htdocs` de XAMPP y accede a `http://localhost/horizonte-travel/` con Apache iniciado (adapta el puerto y la carpeta si es necesario).

Modo recomendado: navegador local.

## Funcionalidades

- Catálogo inicial de seis destinos, buscador por nombre, país y actividades, filtro por tipo de viaje.
- Fichas de destino y tres ofertas de ejemplo; precios ficticios por persona.
- Consejos de preparación del viaje.
- Formulario de contacto con validación y confirmación simulada: no envía ni almacena información. Usa exclusivamente datos ficticios.

## Archivos

- `index.html`: estructura de la página.
- `css/styles.css`: presentación responsive.
- `js/destinos.js`: datos del catálogo.
- `js/app.js`: búsqueda, filtros, fichas y formulario.
- `assets/img/`: ilustraciones SVG originales del proyecto.
- `VERSION`: identificación de la versión; debe coincidir con la documentación y el pie de página.
- `.gitignore`: exclusiones del repositorio.

## Verificación inicial

Comprueba que se muestran el catálogo y las ofertas; que el buscador y el filtro funcionan; que se puede abrir y cerrar una ficha; y que el formulario valida los campos y muestra la confirmación simulada con datos ficticios.

## Uso educativo

No es una agencia comercial. Los viajes y precios son ejemplos para clase. No se realizan reservas ni se envían datos a terceros. No publiques credenciales ni datos personales en el repositorio.

Proyecto ficticio de práctica/laboratorio sin reservas ni datos reales

## Ampliación de documentación (UA3)

- **Requisitos de ejecución:** Navegador web moderno con JavaScript habilitado y editor de texto o código (como Visual Studio Code). Funciona en local sin servidor obligatorio, o en XAMPP (`htdocs/horizonte-travel`) con Apache activo.
- **Cómo comprobar la web:** Abrir `index.html` (o cargar el proyecto en local), verificar que se muestran los destinos y ofertas, probar el buscador y el filtro por tipo de viaje, abrir y cerrar una ficha de destino y comprobar la validación y confirmación simulada del formulario con datos ficticios.
- **Archivos principales:** `index.html` (estructura), `css/styles.css` (estilos), `js/destinos.js` (datos), `js/app.js` (interactividad y formulario), `assets/img/` (ilustraciones SVG), `VERSION` (versión actual) y `.gitignore` (exclusiones).
