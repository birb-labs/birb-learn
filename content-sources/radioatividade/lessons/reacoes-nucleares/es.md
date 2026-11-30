---
title: Reacciones Nucleares
---

:::text
## Cuando el núcleo cambia de verdad

En una **reacción química**, los átomos se reordenan, pero sus **núcleos no cambian**, y la energía involucrada proviene de los electrones más externos. En una **reacción nuclear**, son los **núcleos** los que se transforman: un elemento puede convertirse en otro. Las energías involucradas son **millones de veces mayores** que las de las reacciones químicas.

Ya vimos la desintegración radiactiva, la reacción nuclear **espontánea**. También hay reacciones nucleares **provocadas**, en las que un núcleo es bombardeado con partículas. En todas ellas valen las mismas reglas de conservación:

- conservación del número másico $A$ (suma de los índices superiores);
- conservación de la carga, o del número atómico $Z$ (suma de los índices inferiores);
- conservación de la energía y de la cantidad de movimiento (incluida la energía equivalente a la masa, por la relación de Einstein).
:::

:::text
## Transmutación artificial

En 1919, **Rutherford** bombardeó nitrógeno con partículas alfa y obtuvo oxígeno y un protón, la primera transmutación artificial de un elemento:

$$^{14}_{7}\text{N} + ^{4}_{2}\alpha \;\to\; ^{17}_{8}\text{O} + ^{1}_{1}\text{p}$$

Desde entonces, los físicos produjeron en el laboratorio decenas de elementos que no existen de forma natural (los transuránicos, con $Z > 92$).

## Fisión nuclear

En la **fisión**, un núcleo pesado, al capturar un **neutrón**, se divide en **dos núcleos menores**, liberando algunos neutrones y una gran cantidad de energía. Un ejemplo clásico es el del uranio-235:

$$^{235}_{92}\text{U} + ^{1}_{0}\text{n} \;\to\; ^{141}_{56}\text{Ba} + ^{92}_{36}\text{Kr} + 3\,^{1}_{0}\text{n} + \text{energía}$$

Los neutrones liberados pueden provocar nuevas fisiones en otros núcleos, en una **reacción en cadena**. Si la cadena es controlada, la energía se libera poco a poco, como en una **central nuclear**. Si no es controlada, la energía se libera en fracciones de segundo, como en una **bomba atómica**. Para que la cadena se sostenga, hace falta una cantidad mínima de material fisible, la **masa crítica**.

## Fusión nuclear

En la **fusión**, dos núcleos **ligeros** se unen y forman un núcleo más pesado, liberando aún más energía por unidad de masa que la fisión. Un ejemplo es la fusión de dos isótopos del hidrógeno:

$$^{2}_{1}\text{H} + ^{3}_{1}\text{H} \;\to\; ^{4}_{2}\text{He} + ^{1}_{0}\text{n} + \text{energía}$$

Es la reacción que alimenta al **Sol** y a las demás estrellas. Solo ocurre a temperaturas de millones de grados, en las que los núcleos tienen energía suficiente para vencer la repulsión eléctrica. Todavía no se ha conseguido producir fusión controlada de modo económicamente viable en la Tierra, a pesar de décadas de investigación.
:::

:::text
## De dónde viene la energía

En las reacciones nucleares, la masa total de los productos es algo **menor** que la de los reactivos. La "masa que falta", el **defecto de masa** $\Delta m$, se transforma en energía, por la célebre ecuación de Einstein:

$$E = \Delta m\cdot c^2$$

donde $c \approx 3\cdot 10^8\ \text{m/s}$ es la velocidad de la luz. Como $c^2$ es un número enorme ($9\cdot 10^{16}\ \text{m}^2/\text{s}^2$), una pequeña cantidad de masa se transforma en mucha energía.
:::

:::solved_exercise Ejercicio resuelto 1: completando la fisión
En la reacción $^{235}_{92}\text{U} + ^{1}_{0}\text{n} \to ^{141}_{56}\text{Ba} + ^{92}_{36}\text{Kr} + x\,^{1}_{0}\text{n}$, ¿cuál es el valor de $x$?
---resolution---
Conservación del número másico:

$$235 + 1 = 141 + 92 + x\cdot 1 \quad\Rightarrow\quad 236 = 233 + x \quad\Rightarrow\quad x = 3$$

Comprobación del número atómico: $92 + 0 = 56 + 36 + 0$.

**Respuesta:** $x = 3$ neutrones.
:::

:::solved_exercise Ejercicio resuelto 2: la fusión del deuterio con el tritio
En la reacción $^{2}_{1}\text{H} + ^{3}_{1}\text{H} \to ^{4}_{2}\text{He} + \text{X}$, ¿qué partícula es X?
---resolution---
Número másico: $2 + 3 = 4 + A_X \Rightarrow A_X = 1$.

Número atómico: $1 + 1 = 2 + Z_X \Rightarrow Z_X = 0$.

Una partícula con $A = 1$ y $Z = 0$ es un **neutrón**, $^{1}_{0}\text{n}$.

**Respuesta:** un neutrón.
:::

:::solved_exercise Ejercicio resuelto 3: la transmutación de Rutherford
En la reacción $^{14}_{7}\text{N} + ^{4}_{2}\alpha \to ^{17}_{8}\text{O} + \text{X}$, determina X.
---resolution---
Número másico: $14 + 4 = 17 + A_X \Rightarrow A_X = 1$.

Número atómico: $7 + 2 = 8 + Z_X \Rightarrow Z_X = 1$.

Una partícula con $A = 1$ y $Z = 1$ es un **protón**, $^{1}_{1}\text{p}$.

**Respuesta:** un protón.
:::

:::solved_exercise Ejercicio resuelto 4: la energía de un gramo de masa
¿Cuál es la energía equivalente a la conversión completa de $1\ \text{g}$ de masa? Usa $c = 3\cdot 10^8\ \text{m/s}$.
---resolution---
Convirtiendo a kilogramos: $\Delta m = 1\ \text{g} = 1\cdot 10^{-3}\ \text{kg}$.

$$E = \Delta m\cdot c^2 = 1\cdot 10^{-3}\cdot (3\cdot 10^8)^2 = 1\cdot 10^{-3}\cdot 9\cdot 10^{16} = 9\cdot 10^{13}\ \text{J}$$

Eso equivale a unos $21$ kilotones de TNT, la energía liberada por la bomba de Nagasaki, que convirtió en energía aproximadamente $1\ \text{g}$ de masa.

**Respuesta:** $9\cdot 10^{13}\ \text{J}$.
:::

:::real_world_application Angra dos Reis
Brasil tiene dos centrales nucleares en operación, Angra 1 y Angra 2, en Angra dos Reis, Río de Janeiro, que usan la **fisión** del uranio-235 para calentar agua y mover turbinas, como en una central térmica común, pero sin quemar combustibles y sin emitir gases de efecto invernadero durante la operación. Responden por una fracción pequeña, pero importante, de la electricidad del país. La principal dificultad es el almacenamiento de los residuos radiactivos y la seguridad del reactor.
:::

:::curiosity El Sol es una central de fusión
En el núcleo del Sol, unos $600$ millones de toneladas de hidrógeno se transforman en helio cada segundo. En ese proceso, aproximadamente $4$ millones de toneladas de masa se convierten en energía por segundo, y esa energía llega a la Tierra como luz y calor. El Sol lleva haciendo eso unos $4{,}6$ mil millones de años y aún tiene combustible para otros $5$ mil millones.
:::
