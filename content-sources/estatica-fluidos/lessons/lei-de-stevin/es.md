---
title: Ley de Stevin
---

:::text
## La diferencia de presión entre dos puntos

La lección anterior mostró que la presión causada por el peso de un líquido es $\mu\,g\,h$. Pero la presión en un punto en el interior de un líquido no depende solo del líquido: si el recipiente está abierto, el aire de la atmósfera también empuja la superficie del líquido, y esa presión se **transmite** a todos los puntos del líquido.

La **ley de Stevin** (o ley fundamental de la hidrostática) relaciona la presión en dos puntos cualesquiera de un líquido **homogéneo** en **equilibrio**:

> La diferencia de presión entre dos puntos de un líquido en equilibrio es igual al producto de la densidad del líquido por la aceleración de la gravedad y por la diferencia de profundidad entre ellos.

$$\Delta p = p_B - p_A = \mu\,g\,\Delta h$$

donde $\Delta h$ es la diferencia de **profundidad** (medida en la vertical) entre los puntos.
:::

:::text
## Presión absoluta en un punto

Tomando el punto $A$ en la superficie libre del líquido, donde la presión es $p_0$ (la presión que actúa sobre la superficie, normalmente la presión atmosférica), la presión en un punto $B$ a una profundidad $h$ es:

$$\boxed{p = p_0 + \mu\,g\,h}$$

Llamamos a $p$ **presión absoluta** (o total). La parte $\mu\,g\,h$ es la presión **efectiva**, **manométrica** o hidrostática: cuánto está la presión por encima de la presión de la superficie.

## Consecuencias importantes

1. **Los puntos de un mismo líquido en la misma horizontal tienen la misma presión.** Si $\Delta h = 0$, entonces $\Delta p = 0$. Por eso la superficie de un líquido en reposo es **horizontal**: es una superficie de presión constante (una superficie isobárica).
2. **El gráfico de la presión en función de la profundidad es una recta** que empieza en $p_0$ (en $h = 0$) y tiene pendiente $\mu\,g$.
3. **La presión aplicada a la superficie se transmite a todo el líquido** (lo que será generalizado por el principio de Pascal).
4. La ley de Stevin vale para **un único líquido continuo** en equilibrio. Si hay dos líquidos que no se mezclan, aplicamos la ley por separado en cada uno.
:::

:::solved_exercise Ejercicio resuelto 1: presión en un lago
Un lago está expuesto a la atmósfera, con $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$. ¿Cuál es la presión absoluta en un punto a $20\ \text{m}$ de profundidad? Datos: $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---resolution---
Por la ley de Stevin:

$$p = p_0 + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 20 = 1{,}0\cdot 10^5 + 2{,}0\cdot 10^5 = 3{,}0\cdot 10^5\ \text{Pa}$$

En atmósferas ($1\ \text{atm} \approx 10^5\ \text{Pa}$), son $3\ \text{atm}$: $1\ \text{atm}$ de la atmósfera más $2\ \text{atm}$ del agua.

**Respuesta:** $3{,}0\cdot 10^5\ \text{Pa}$.
:::

:::solved_exercise Ejercicio resuelto 2: un buzo desciende
Un buzo desciende de $10\ \text{m}$ a $30\ \text{m}$ de profundidad en agua de mar (usa $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$). ¿Cuánto aumenta la presión sobre él?
---resolution---
La diferencia de profundidad es $\Delta h = 30 - 10 = 20\ \text{m}$. Por la ley de Stevin:

$$\Delta p = \mu\,g\,\Delta h = 1000\cdot 10\cdot 20 = 2{,}0\cdot 10^5\ \text{Pa}$$

Observa que no necesitamos conocer la presión en la superficie: la ley de Stevin da directamente la **diferencia**.

**Respuesta:** la presión aumenta $2{,}0\cdot 10^5\ \text{Pa}$, cerca de $2\ \text{atm}$.
:::

:::solved_exercise Ejercicio resuelto 3: dos puntos en el aceite
En un tanque con aceite de densidad $800\ \text{kg/m}^3$, un punto $B$ está $5\ \text{m}$ por debajo de un punto $A$. ¿Cuál es la diferencia de presión $p_B - p_A$? Usa $g = 10\ \text{m/s}^2$.
---resolution---
$$p_B - p_A = \mu\,g\,\Delta h = 800\cdot 10\cdot 5 = 40\,000\ \text{Pa} = 4{,}0\cdot 10^4\ \text{Pa}$$

**Respuesta:** $4{,}0\cdot 10^4\ \text{Pa}$ (el punto más profundo tiene la mayor presión).
:::

:::simulator
La ley de Stevin en acción
Con la presión en la superficie en $10^5$ Pa (la atmósfera), arrastra la profundidad y observa cómo la presión absoluta crece linealmente. Cada 10 m de agua, la presión sube cerca de $10^5$ Pa, es decir, una atmósfera.
:::

:::solved_exercise Ejercicio resuelto 4: presión absoluta y presión manométrica
Un submarino está a $100\ \text{m}$ de profundidad en el mar ($\mu = 1000\ \text{kg/m}^3$; $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$; $g = 10\ \text{m/s}^2$). Determina la presión manométrica (efectiva) y la presión absoluta en el casco, en pascales y en atmósferas.
---resolution---
**Presión manométrica** (solo la columna de agua):

$$p_{man} = \mu\,g\,h = 1000\cdot 10\cdot 100 = 1{,}0\cdot 10^6\ \text{Pa} \quad(10\ \text{atm})$$

**Presión absoluta** (suma la atmósfera):

$$p = p_0 + p_{man} = 1{,}0\cdot 10^5 + 1{,}0\cdot 10^6 = 1{,}1\cdot 10^6\ \text{Pa} \quad(11\ \text{atm})$$

**Respuesta:** $p_{man} = 1{,}0\cdot 10^6\ \text{Pa}$ ($10\ \text{atm}$) y $p = 1{,}1\cdot 10^6\ \text{Pa}$ ($11\ \text{atm}$).
:::

:::real_world_application Por qué duelen los oídos al sumergirse
Al descender en una piscina profunda, la presión del agua sobre el tímpano aumenta y lo empuja hacia adentro, hasta que la presión del aire en el oído medio se iguala a la de afuera. Por eso sentimos dolor y, al "destapar" el oído, equilibramos las presiones. Para el cuerpo, lo que importa es la **diferencia** de presión entre los dos lados del tímpano, que es exactamente lo que calcula la ley de Stevin.
:::

:::curiosity Simon Stevin, el ingeniero de las muchas ideas
El nombre de la ley homenajea a **Simon Stevin** (1548 a 1620), matemático e ingeniero flamenco. Además de contribuir a la hidrostática, introdujo el uso de los **números decimales** en Europa y, a partir de un razonamiento con una cadena sobre un plano inclinado, llegó a la regla del paralelogramo de fuerzas, el mismo concepto que viste en la primera lección de Estática.
:::
