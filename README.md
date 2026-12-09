# sv

Todo lo que necesitas para crear un proyecto de Svelte, con tecnología de [`sv`](https://github.com/sveltejs/cli).

## Crear un proyecto

Si ves esto, probablemente ya hiciste este paso. ¡Felicidades!

```sh
# crear un nuevo proyecto
npx sv create my-app
```

Para recrear este proyecto con la misma configuración:

```sh
# recrear este proyecto
npx sv@1.7.1 create --template minimal --types ts --install npm crud-supabase
```

## Agregar funciones

Agrega funciones a tu proyecto con `sv add`:

```sh
npx sv add
```

Por ejemplo, para agregar Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Desarrollo

Cuando hayas creado el proyecto e instalado las dependencias con `npm install` (o `pnpm install` o `yarn`), inicia el servidor de desarrollo:

```sh
npm run dev

# o inicia el servidor y abre la app en una nueva pestaña del navegador
npm run dev -- --open
```

## Compilación

Para crear una versión de producción de tu app:

```sh
npm run build
```

Puedes previsualizar la compilación de producción con `npm run preview`.

> Para desplegar tu app, es posible que necesites instalar un [adaptador](https://svelte.dev/docs/kit/adapters) para tu entorno de destino.
