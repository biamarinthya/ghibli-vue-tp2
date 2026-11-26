# GhibliVue

Trabajo Práctico del Segundo Parcial de Aplicaciones para Dispositivos Móviles.

## Integrante

- Bianca Marinthya Vargas Banchon

## Tema y API

GhibliVue es un catálogo de películas de Studio Ghibli desarrollado con Vue 3 y Vite.
Permite buscar películas por título, filtrarlas por director, consultar sus fichas y guardar favoritas en el navegador.

La aplicación obtiene los datos de Studio Ghibli API (https://ghibliapi.vercel.app/).

- `GET /films` obtiene el catálogo de películas.
- `GET /films/:id` obtiene la ficha de una película por su identificador.

La búsqueda por título y el filtro por director se aplican localmente sobre las películas obtenidas con `fetch`. Los dos criterios se pueden combinar y se guardan en la URL para que sea posible recargar o compartir la búsqueda. Los resultados se muestran de a ocho películas por página.

## Aplicación publicada

[Abrir GhibliVue en Firebase Hosting](https://ghibli-vue-tp2.web.app)

## Instalación y ejecución local

Usar Node.js 22.18 o posterior de la rama 22, o Node.js 24.12 o superior.

1. Clonar el repositorio y abrir una terminal en la carpeta que contiene `package.json`.
2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Configurar el archivo `.env` como se indica en la sección siguiente.
4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección que Vite muestra junto a `Local`.

## Variables de entorno

En una instalación nueva, hacer una copia de `.env.example` en la raíz del proyecto
y nombrarla `.env`.

Para obtener los valores, abrir la consola de Firebase y entrar en **Configuración
del proyecto → General → Tus apps**. Seleccionar la aplicación web y consultar
el objeto `firebaseConfig` en la configuración del SDK.

| Variable en `.env` | Campo de `firebaseConfig` |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | `appId` |

El recomendador usa Firebase AI Logic con el proveedor Gemini Developer API.
La variable `VITE_FIREBASE_API_KEY` corresponde a la configuración web de Firebase.
Firebase administra la clave de Gemini.

Si se modifica `.env` con Vite en ejecución, reiniciar el servidor para cargar
los nuevos valores.

## Recomendador de películas con IA

La aplicación usa Gemini mediante Firebase AI Logic (`firebase/ai`) con el
modelo `gemini-3.8-flash`. En la pantalla **Recomendador IA**, el usuario puede
escribir qué tiene ganas de ver o elegir una de las sugerencias.

Por ejemplo: «Quiero una película de menos de 90 minutos. Decime cuánto dura
y por qué me la recomendás».

La aplicación envía el pedido junto con los títulos, directores, años,
duraciones, puntajes y sinopsis del catálogo cargado. Le pide a Gemini que
recomiende hasta tres películas de esa lista y explique su elección en español.
Cuando la respuesta menciona un título del catálogo, se muestra un enlace
para abrir su ficha.

Si se alcanza la cuota gratuita, la pantalla muestra el mensaje «Se alcanzó el
límite de uso de la IA. Volvé a intentar más tarde» y ofrece el botón **Reintentar**.

## Capturas de la aplicación

### Vista de escritorio

![Catálogo de Studio Ghibli en escritorio con varias películas por fila](./capturas/escritorio.png)

### Vista móvil a 375 px

![Catálogo de Studio Ghibli a 375 px con los filtros apilados y una película por fila](./capturas/movil.png)

## Enlaces del proyecto

- [Ver la aplicación en Firebase](https://ghibli-vue-tp2.web.app)
- [Ver el código fuente en GitHub](https://github.com/biamarinthya/ghibli-vue-tp2)
