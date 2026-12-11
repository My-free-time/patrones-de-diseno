# Patrones de diseño

Curso práctico de diseño de software que continúa SOLID y Clean Code. Cada clase
parte de una decisión concreta y la conecta con el código de una aplicación de
pedidos.

| Clase                                            | Práctica                                                                 |
| ------------------------------------------------ | ------------------------------------------------------------------------ |
| [Introducción](clases/01-introduccion/README.md) | Reconocer problemas recurrentes y elegir una solución según el contexto. |
| [Strategy](clases/02-strategy/envios.ts)         | Incorporar una tarifa de envío y comprobar el umbral de envío gratuito.  |
| [Adapter](clases/03-adapter/pedidos.ts)          | Traducir el formato de un proveedor al contrato interno del pedido.      |

Los ejemplos son archivos TypeScript independientes que se pueden ejecutar con
una versión de Node.js que admita TypeScript de forma nativa, por ejemplo
`node clases/02-strategy/envios.ts`. Las explicaciones paso a paso, los ejercicios
y los cuestionarios están en [el contenido del curso](tutorials/patrones-de-diseno.json).

## Actualizar la copia del portafolio

Este repositorio contiene la fuente del curso. Desde la raíz del portafolio,
importa la versión que quieras mostrar con:

```sh
npm run tutorials:sync -- ../patrones-de-diseno/tutorials/patrones-de-diseno.json
```

El importador valida el contenido y sus rutas. El portafolio sirve esa copia
local, que se publica con el siguiente despliegue del sitio.
