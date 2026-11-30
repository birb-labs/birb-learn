---
title: Desintegración Radiactiva y Semivida
---

:::text
## Un proceso aleatorio con una regularidad sorprendente

Un núcleo radiactivo emite su radiación y se transforma en otro, y decimos que se ha **desintegrado**. No hay forma de predecir **cuándo** se desintegrará un núcleo específico: es un proceso **aleatorio**, que no depende de la temperatura, de la presión ni de las reacciones químicas en las que participe el átomo. Pero en una muestra con **muchos** núcleos, el comportamiento colectivo es muy regular: en cada intervalo de tiempo fijo, **la misma fracción** de los núcleos presentes se desintegra.

Ese intervalo es la **semivida** (o período de semidesintegración), $T$:

> La **semivida** de un nucleido radiactivo es el tiempo necesario para que **la mitad** de los núcleos de una muestra se desintegre.

Cada nucleido tiene su semivida, que puede variar de fracciones de segundo a miles de millones de años:

| Nucleido | Semivida aproximada |
|---|---|
| Tecnecio-99m | $6\ \text{horas}$ |
| Yodo-131 | $8\ \text{días}$ |
| Cobalto-60 | $5{,}3\ \text{años}$ |
| Cesio-137 | $30\ \text{años}$ |
| Carbono-14 | $5730\ \text{años}$ |
| Uranio-238 | $4{,}5\ \text{mil millones de años}$ |
:::

:::text
## La ley de la desintegración

Después de $n$ semividas, lo que queda de la muestra es:

$$N = \frac{N_0}{2^{\,n}} \qquad\text{o}\qquad m = \frac{m_0}{2^{\,n}} \qquad\text{con}\qquad n = \frac{t}{T}$$

donde $N_0$ (o $m_0$) es la cantidad inicial, $t$ el tiempo transcurrido y $T$ la semivida. Puede leerse como una secuencia:

| Tiempo | $0$ | $T$ | $2T$ | $3T$ | $4T$ | $5T$ |
|---|---|---|---|---|---|---|
| Fracción que queda | $1$ | $\tfrac{1}{2}$ | $\tfrac{1}{4}$ | $\tfrac{1}{8}$ | $\tfrac{1}{16}$ | $\tfrac{1}{32}$ |
| Fracción ya desintegrada | $0$ | $50\,\%$ | $75\,\%$ | $87{,}5\,\%$ | $93{,}75\,\%$ | $96{,}9\,\%$ |

La gráfica de la cantidad restante en función del tiempo es una **curva exponencial decreciente**: cae rápido al principio y luego cada vez más despacio, acercándose a cero, **sin llegar nunca** a él.

## Actividad

La **actividad** de una muestra es el número de desintegraciones por segundo. Su unidad en el SI es el **becquerel** (Bq), que equivale a $1$ desintegración por segundo. La actividad también **cae a la mitad cada semivida**, pues es proporcional al número de núcleos que aún no se han desintegrado:

$$A = \frac{A_0}{2^{\,n}}$$
:::

:::solved_exercise Ejercicio resuelto 1: tres semividas
Una muestra de $80\ \text{g}$ de un isótopo radiactivo tiene semivida de $5$ días. ¿Cuánto queda después de $15$ días?
---resolution---
El número de semividas es $n = \dfrac{t}{T} = \dfrac{15}{5} = 3$.

$$m = \frac{m_0}{2^n} = \frac{80}{2^3} = \frac{80}{8} = 10\ \text{g}$$

Paso a paso: $80 \to 40 \to 20 \to 10$.

**Respuesta:** $10\ \text{g}$.
:::

:::solved_exercise Ejercicio resuelto 2: cuánto tiempo hasta que queda una fracción
Un isótopo tiene semivida de $3\ \text{h}$. ¿En cuánto tiempo una muestra se reduce a $\dfrac{1}{32}$ de la cantidad inicial?
---resolution---
Necesitamos $\dfrac{1}{2^n} = \dfrac{1}{32}$, luego $2^n = 32$ y $n = 5$ semividas.

$$t = n\cdot T = 5\cdot 3 = 15\ \text{h}$$

**Respuesta:** $15\ \text{h}$.
:::

:::solved_exercise Ejercicio resuelto 3: descubriendo la semivida
De una muestra inicial de $100\ \text{g}$ quedan $6{,}25\ \text{g}$ después de $20$ días. ¿Cuál es la semivida?
---resolution---
La fracción que queda es $\dfrac{6{,}25}{100} = \dfrac{1}{16}$, luego $2^n = 16$ y $n = 4$ semividas.

$$T = \frac{t}{n} = \frac{20}{4} = 5\ \text{días}$$

**Respuesta:** $5$ días.
:::

:::simulator
La curva de desintegración
Cambia la masa inicial, la semivida y el tiempo transcurrido. Observa la masa restante caer a la mitad en cada semivida y la curva acercarse a cero sin tocarlo. Con 80 g y una semivida de 5 días, después de 15 días quedan 10 g.
:::

:::solved_exercise Ejercicio resuelto 4: actividad de una fuente
La actividad de una fuente radiactiva es $1600\ \text{Bq}$ en cierto instante. Sabiendo que la semivida es de $2\ \text{h}$, ¿cuál será la actividad después de $8\ \text{h}$?
---resolution---
$$n = \frac{8}{2} = 4 \qquad\Rightarrow\qquad A = \frac{1600}{2^4} = \frac{1600}{16} = 100\ \text{Bq}$$

**Respuesta:** $100\ \text{Bq}$.
:::

:::real_world_application Por qué los residuos radiactivos exigen siglos de cuidado
El cesio-137, residuo común de reactores y de algunos procedimientos médicos, tiene semivida de unos $30$ años. Después de $300$ años ($10$ semividas), queda cerca del $0{,}1\,\%$ de la actividad original. Para elementos de semivida larga, como el plutonio-239 ($24\,000$ años), el almacenamiento debe durar cientos de miles de años. Por eso el desecho seguro de residuos radiactivos es uno de los grandes desafíos de la energía nuclear.
:::

:::curiosity La banana radiactiva
La banana contiene **potasio-40**, un isótopo radiactivo natural, con semivida de unos $1{,}25$ mil millones de años. Cada banana emite la radiación de aproximadamente $15$ desintegraciones por segundo. Esto no es peligroso: tu cuerpo también contiene potasio-40, y el nivel de radiación natural en que vivimos es pequeño. Los físicos llegan a usar la "dosis banana" como unidad informal para comparar dosis muy pequeñas.
:::
