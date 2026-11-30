---
title: Presión Hidrostática
---

:::text
## La presión que hace el líquido por su propio peso

Un líquido en reposo dentro de un recipiente ejerce fuerza sobre las paredes y sobre cualquier cuerpo sumergido en él. Parte de esa presión se debe al **peso del propio líquido**, y aumenta con la profundidad: cuanto más profundo, más líquido hay encima. Es la **presión hidrostática**, y es la que sentiste en los oídos al sumergirte en el fondo de una piscina.

## Deduciendo la fórmula

Imagina una columna de líquido de altura $h$ sobre un área $A$ del fondo de un recipiente. El volumen de la columna es $V = A\,h$, y su masa es $m = \mu\,V = \mu\,A\,h$, donde $\mu$ es la densidad del líquido. El peso de la columna es la fuerza sobre el fondo:

$$F = m\,g = \mu\,A\,h\,g$$

Dividiendo por el área:

$$\boxed{p_{hid} = \mu\,g\,h}$$

donde $p_{hid}$ es la presión hidrostática (Pa), $\mu$ es la densidad del líquido ($\text{kg/m}^3$), $g$ es la aceleración de la gravedad ($\text{m/s}^2$) y $h$ es la profundidad (m), medida desde la **superficie libre** del líquido.
:::

:::text
## Qué nos dice la fórmula

- La presión **aumenta linealmente con la profundidad**: duplicar la profundidad duplica la presión.
- **Depende de la densidad** del líquido: en el mercurio, que es $13{,}6$ veces más denso que el agua, la presión es $13{,}6$ veces mayor, a la misma profundidad.
- **No depende del área** del fondo, ni de la **forma** del recipiente: solo de la profundidad, de la densidad del líquido y de $g$. Este resultado, que sorprende al principio, a veces se llama **paradoja hidrostática**: recipientes de formas muy diferentes, pero llenos del mismo líquido hasta la misma altura, tienen la misma presión en el fondo.
- En puntos **a la misma profundidad** dentro del mismo líquido, la presión es la misma.

Atención: la fuerza sobre el fondo es la presión **por el área** ($F = p\,A$). La presión es la misma, pero la fuerza es mayor en un fondo de mayor área.
:::

:::solved_exercise Ejercicio resuelto 1: presión en el agua
¿Cuál es la presión hidrostática a $5\ \text{m}$ de profundidad en el agua ($\mu = 1000\ \text{kg/m}^3$)? Dato: $g = 10\ \text{m/s}^2$.
---resolution---
$$p_{hid} = \mu\,g\,h = 1000\cdot 10\cdot 5 = 50\,000\ \text{Pa}$$

Eso equivale a cerca de media atmósfera.

**Respuesta:** $5{,}0\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Ejercicio resuelto 2: la columna de mercurio
Calcula la presión hidrostática ejercida por una columna de mercurio ($\mu = 13\,600\ \text{kg/m}^3$) de $76\ \text{cm}$ de altura. Usa $g = 10\ \text{m/s}^2$.
---resolution---
Convirtiendo la altura: $h = 76\ \text{cm} = 0{,}76\ \text{m}$.

$$p_{hid} = 13\,600\cdot 10\cdot 0{,}76 = 103\,360\ \text{Pa} \approx 1{,}03\cdot 10^5\ \text{Pa}$$

Este valor es muy próximo a $1$ atmósfera, lo que no es casualidad: veremos en la lección sobre presión atmosférica que $76\ \text{cmHg}$ es exactamente la presión atmosférica a nivel del mar.

**Respuesta:** aproximadamente $1{,}03\cdot 10^5\ \text{Pa}$.
:::

:::simulator
Presión a una profundidad dada
Cambia la profundidad y la densidad del líquido para ver la presión de la columna de líquido. Con la presión en la superficie igual a cero, el valor mostrado es la presión hidrostática pura, $\mu\,g\,h$. Cambia el líquido por mercurio (densidad 13 600) y compara.
:::

:::solved_exercise Ejercicio resuelto 3: la fuerza en el fondo de una piscina
El fondo de una piscina está a $2\ \text{m}$ de profundidad y tiene un área de $50\ \text{m}^2$. ¿Cuál es la fuerza ejercida por el agua sobre el fondo? Considera solo la presión del agua ($\mu = 1000\ \text{kg/m}^3$; $g = 10\ \text{m/s}^2$).
---resolution---
Presión en el fondo:

$$p = \mu\,g\,h = 1000\cdot 10\cdot 2 = 20\,000\ \text{Pa}$$

Fuerza en el fondo:

$$F = p\,A = 20\,000\cdot 50 = 1\,000\,000\ \text{N} = 10^6\ \text{N}$$

Esa fuerza equivale al peso de $100$ toneladas, que es exactamente el peso del agua de la piscina ($V = 100\ \text{m}^3$), pues el fondo es plano y las paredes son verticales.

**Respuesta:** $10^6\ \text{N}$.
:::

:::real_world_application Represas y buceo
Las paredes de una represa son más anchas en la base que en la parte superior porque la presión aumenta con la profundidad: la base sufre la mayor presión y la mayor fuerza. Por el mismo motivo, los submarinos y los buzos profesionales tienen límites de profundidad: cada $10\ \text{m}$ de agua, la presión aumenta cerca de $1$ atmósfera, y a $100\ \text{m}$ la presión del líquido ya es de aproximadamente $10$ atmósferas.
:::

:::curiosity La paradoja hidrostática
Imagina tres recipientes de formas muy diferentes (un cilindro, un embudo y un florero con la boca más ancha que el fondo), todos con el mismo líquido hasta la misma altura y con fondos de igual área. La presión en el fondo es igual en los tres, y la fuerza sobre el fondo también. Lo que cambia es el peso total del líquido: en el embudo abierto hacia arriba el líquido pesa más que la fuerza en el fondo, porque las paredes inclinadas sostienen parte del peso. El fenómeno se conoce desde el siglo XVII y es una buena prueba de intuición: la presión en el fondo depende de la altura del líquido, no de la cantidad.
:::
