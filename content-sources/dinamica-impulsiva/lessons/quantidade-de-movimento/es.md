---
title: Cantidad de Movimiento
---

:::text
## El "tamaño" de un movimiento

¿Por qué es mucho más difícil detener un camión que una bicicleta a la misma velocidad? ¿Y por qué una bala, aun con poca masa, causa daños graves? En ambos casos lo que importa es una combinación de **masa** y **velocidad**. Esa magnitud es la **cantidad de movimiento** (o **momento lineal**) de un cuerpo:

$$\vec Q = m\,\vec v$$

- Es una magnitud **vectorial**, con la misma dirección y sentido que la velocidad.
- La unidad en el SI es el $\text{kg}\cdot\text{m/s}$.
- Un cuerpo en reposo tiene $Q = 0$.
- Según el sistema de referencia, la velocidad cambia, y la cantidad de movimiento también.

La cantidad de movimiento de un **sistema** de cuerpos es la **suma vectorial** de las cantidades de movimiento de cada uno:

$$\vec Q_{sist} = \vec Q_1 + \vec Q_2 + \dots = m_1\vec v_1 + m_2\vec v_2 + \dots$$

En un problema unidimensional usamos signos: positivo para un sentido elegido y negativo para el opuesto.
:::

:::solved_exercise Ejercicio resuelto 1: la cantidad de movimiento de un auto
Un auto de $1200\ \text{kg}$ viaja a $72\ \text{km/h}$. ¿Cuál es el módulo de su cantidad de movimiento?
---resolution---
Convirtiendo la velocidad: $72\ \text{km/h} = \dfrac{72}{3{,}6} = 20\ \text{m/s}$.

$$Q = m\,v = 1200\cdot 20 = 24\,000\ \text{kg}\cdot\text{m/s}$$

**Respuesta:** $2{,}4\cdot 10^4\ \text{kg}\cdot\text{m/s}$.
:::

:::solved_exercise Ejercicio resuelto 2: sistema con sentidos opuestos
Dos patinadores se mueven en línea recta sobre el hielo, en sentidos opuestos: uno de $2\ \text{kg}$ a $3\ \text{m/s}$ hacia la derecha y otro de $4\ \text{kg}$ a $1{,}5\ \text{m/s}$ hacia la izquierda. ¿Cuál es la cantidad de movimiento del sistema?
---resolution---
Tomando la derecha como positiva:

$$Q_{sist} = m_1v_1 + m_2v_2 = 2\cdot 3 + 4\cdot(-1{,}5) = 6 - 6 = 0$$

**Respuesta:** $0$. Aun con los dos cuerpos en movimiento, las cantidades de movimiento se cancelan.
:::

:::text
## Cantidad de movimiento y energía cinética

La cantidad de movimiento y la energía cinética describen el movimiento de modo diferente:

| Magnitud | Fórmula | Tipo | ¿Puede ser negativa? |
|---|---|---|---|
| Cantidad de movimiento | $Q = m\,v$ | vectorial | sí (depende del sentido) |
| Energía cinética | $E_c = \dfrac{m\,v^2}{2}$ | escalar | no |

Se relacionan por:

$$E_c = \frac{Q^2}{2m}$$

Esto muestra que, para la misma cantidad de movimiento, el cuerpo de menor masa tiene la mayor energía cinética. Es también el motivo por el que la cantidad de movimiento se conserva en choques en los que la energía cinética **no** se conserva.
:::

:::solved_exercise Ejercicio resuelto 3: de la cantidad de movimiento a la energía
Un cuerpo de $5\ \text{kg}$ tiene una cantidad de movimiento de módulo $10\ \text{kg}\cdot\text{m/s}$. Calcula su velocidad y su energía cinética.
---resolution---
$$v = \frac{Q}{m} = \frac{10}{5} = 2\ \text{m/s}$$

$$E_c = \frac{Q^2}{2m} = \frac{10^2}{2\cdot 5} = \frac{100}{10} = 10\ \text{J}$$

Comprobación: $\dfrac{m\,v^2}{2} = \dfrac{5\cdot 2^2}{2} = 10\ \text{J}$.

**Respuesta:** $v = 2\ \text{m/s}$ y $E_c = 10\ \text{J}$.
:::

:::text
## La segunda ley de Newton en su forma original

Newton enunció su segunda ley en términos de la cantidad de movimiento: la fuerza resultante es la **tasa de variación** de la cantidad de movimiento.

$$\vec F_R = \frac{\Delta\vec Q}{\Delta t}$$

Para una masa constante, $\Delta\vec Q = m\,\Delta\vec v$, y la expresión se reduce a la forma conocida $\vec F_R = m\,\vec a$. La forma con $\Delta\vec Q$ es más general: también vale cuando la masa varía (como en un cohete) y se conecta directamente con el impulso, que veremos a continuación.
:::

:::real_world_application Por qué la bala es peligrosa
Una bala de $10\ \text{g}$ a $400\ \text{m/s}$ tiene $Q = 4\ \text{kg}\cdot\text{m/s}$, pero una pelota de fútbol de $0{,}43\ \text{kg}$ a $20\ \text{m/s}$ tiene $Q = 8{,}6\ \text{kg}\cdot\text{m/s}$, mayor. Sin embargo, la bala es mucho más peligrosa. La razón está en la energía y el área: la bala tiene $E_c = 800\ \text{J}$ concentrados en un área minúscula, mientras que la pelota tiene $86\ \text{J}$ repartidos en un área grande. La cantidad de movimiento dice cuánto "empujón" transmite el cuerpo, y la energía cinética y el área dicen cuánto daño hace.
:::

:::curiosity La cantidad de movimiento y la luz
Incluso la luz, que no tiene masa, transporta cantidad de movimiento. Por eso un haz de luz muy intenso ejerce una pequeña **presión de radiación**. Esta idea es la base de las velas solares: naves espaciales con enormes velas reflectantes que son impulsadas lentamente por la luz del Sol, sin combustible.
:::
