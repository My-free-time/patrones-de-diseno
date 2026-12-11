# ¿Qué problema resuelve un patrón de diseño?

**Los patrones de diseño son soluciones reutilizables y probadas para problemas
recurrentes.** Un patrón explica cómo organizar responsabilidades en un contexto
determinado. Se adapta al lenguaje y al problema del proyecto.

## Primero, observa el problema

Una forma rápida de doblar camisetas funciona porque esas prendas tienen una
forma parecida. Si cambia la prenda, conviene comprobar si las mismas maniobras
todavía sirven. Con el código ocurre algo similar: conocer una técnica ayuda
cuando reconoces las condiciones en las que funciona.

Imagina que vas al trabajo y puedes cruzar una calle con tráfico escolar o rodear
la zona. La ruta que elijas depende de la hora y de si priorizas la distancia o el
tiempo. En una tienda ocurre algo parecido con los envíos: el retiro, la entrega
estándar y el envío exprés resuelven la misma necesidad con reglas distintas. El
patrón **Strategy** permite representar esas reglas e intercambiarlas según el
pedido.

## Tres familias que encontrarás en el curso

| Familia           | Pregunta que ayuda a resolver                                                         | Ejemplos                  |
| ----------------- | ------------------------------------------------------------------------------------- | ------------------------- |
| Creacionales      | ¿Quién crea los objetos y cómo decide qué crear?                                      | Factory Method, Singleton |
| Estructurales     | ¿Cómo encajan componentes con contratos distintos o cómo se amplía su comportamiento? | Adapter, Decorator        |
| De comportamiento | ¿Cómo colaboran los componentes o cambian las reglas que usan?                        | Strategy, Observer        |

El patrón Decorator añade comportamiento envolviendo un objeto. Los decoradores
de TypeScript son una característica del lenguaje con su propia finalidad.

## Antes de usar un patrón

1. Describe el problema con un caso concreto y señala qué se repite o cambia.
2. Identifica el comportamiento que debe mantenerse y cómo comprobarlo.
3. Compara cuánto simplifica el próximo cambio frente al costo de introducir
   otra capa o contrato.

Los nombres compartidos ayudan al equipo a comunicar una decisión. Si alguien
propone Adapter para integrar un proveedor, todos pueden discutir dónde traducir
los datos y qué contrato conservar. Las tres familias organizan patrones
conocidos. Un equipo también puede documentar soluciones recurrentes propias.

## Ejercicio sin código

Una tienda ofrece retiro gratuito y entrega estándar. Luego incorpora envío
exprés, cuyo costo cambia según el peso y la zona. ¿Qué parte del pedido queda
igual? ¿Qué regla separarías? ¿Qué ejemplos usarías para comprobar que el retiro
y la entrega estándar siguen funcionando?

_Resumen original preparado a partir de las notas de la clase introductoria
compartidas para el curso._
