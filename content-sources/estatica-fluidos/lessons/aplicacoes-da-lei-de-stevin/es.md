---
title: Aplicaciones de la Ley de Stevin
---

:::text
## Dos ideas para resolver casi todo

La ley de Stevin, $p = p_0 + \mu\,g\,h$, resuelve muchos problemas prácticos con dos ideas simples:

1. **Misma horizontal, mismo líquido, misma presión.** Dentro de un único líquido continuo, dos puntos al mismo nivel tienen la misma presión.
2. **La presión aumenta al bajar y disminuye al subir**, en la razón $\mu\,g$ por metro de desnivel.

Vamos a aplicarlas a tres situaciones clásicas: el tubo en U con dos líquidos, el manómetro y el abastecimiento de agua.
:::

:::text
## Tubo en U con dos líquidos que no se mezclan

Colocamos en un tubo en U dos líquidos **inmiscibles** (que no se mezclan), como agua y aceite. En equilibrio, el líquido más denso queda abajo. Para relacionar las alturas, elegimos un punto de la **superficie de separación** entre los líquidos en una rama y el punto **al mismo nivel**, pero en la otra rama, dentro del **mismo líquido** de abajo. Los dos puntos tienen la misma presión.

Si $h_1$ es la altura de la columna del líquido $1$ sobre ese nivel y $h_2$ la del líquido $2$, y las dos ramas están abiertas a la atmósfera:

$$p_0 + \mu_1\,g\,h_1 = p_0 + \mu_2\,g\,h_2 \quad\Rightarrow\quad \mu_1\,h_1 = \mu_2\,h_2$$

Las alturas de las columnas son **inversamente proporcionales** a las densidades: el líquido menos denso forma la columna más alta.
:::

:::solved_exercise Ejercicio resuelto 1: la densidad de un aceite
En un tubo en U abierto, hay agua ($\mu = 1000\ \text{kg/m}^3$) y aceite, que no se mezclan. Al nivel de la superficie de separación, la columna de agua de la otra rama tiene $20\ \text{cm}$ de altura, y la columna de aceite tiene $25\ \text{cm}$. ¿Cuál es la densidad del aceite?
---resolution---
Igualando las presiones al nivel de la superficie de separación:

$$\mu_{agua}\,h_{agua} = \mu_{aceite}\,h_{aceite} \quad\Rightarrow\quad 1000\cdot 20 = \mu_{aceite}\cdot 25$$

$$\mu_{aceite} = \frac{20\,000}{25} = 800\ \text{kg/m}^3$$

Podemos dejar las alturas en centímetros, porque aparecen en los dos lados de la ecuación.

**Respuesta:** $800\ \text{kg/m}^3$.
:::

:::text
## Manómetro de tubo abierto

El **manómetro** es un instrumento que mide la presión de un gas dentro de un recipiente. En su versión más simple, es un tubo en U con un líquido (agua, aceite o mercurio), con una rama conectada al gas y la otra abierta a la atmósfera.

Si el líquido está **más alto** en la rama abierta, con una diferencia de nivel $h$, la presión del gas es mayor que la atmosférica:

$$p_{gas} = p_{atm} + \mu\,g\,h$$

Si está más alto en la rama del gas, la presión del gas es menor: $p_{gas} = p_{atm} - \mu\,g\,h$. La diferencia $p_{gas} - p_{atm}$ es la presión **manométrica** del gas.
:::

:::solved_exercise Ejercicio resuelto 2: midiendo la presión de un gas
Un manómetro de tubo en U abierto contiene agua. Una rama está conectada a un recipiente con gas, y el nivel del agua en la rama abierta está $0{,}50\ \text{m}$ **por encima** del nivel en la rama del gas. Siendo $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, ¿cuál es la presión del gas? Usa $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---resolution---
El nivel está más alto en la rama abierta, entonces el gas tiene presión **mayor** que la atmósfera:

$$p_{gas} = p_{atm} + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 0{,}50 = 1{,}0\cdot 10^5 + 5{,}0\cdot 10^3 = 1{,}05\cdot 10^5\ \text{Pa}$$

**Respuesta:** $1{,}05\cdot 10^5\ \text{Pa}$.
:::

:::solved_exercise Ejercicio resuelto 3: manómetro de mercurio
Un manómetro con mercurio ($\mu = 13\,600\ \text{kg/m}^3$) indica un desnivel de $10\ \text{cm}$ entre las dos ramas. ¿Cuál es la presión manométrica correspondiente? Usa $g = 10\ \text{m/s}^2$.
---resolution---
Convirtiendo: $h = 10\ \text{cm} = 0{,}10\ \text{m}$.

$$p_{man} = \mu\,g\,h = 13\,600\cdot 10\cdot 0{,}10 = 13\,600\ \text{Pa}$$

Como el mercurio es muy denso, un desnivel de pocos centímetros mide presiones considerables. Por eso se usa en manómetros de alta sensibilidad y, tradicionalmente, en la medida de la presión arterial (en mmHg).

**Respuesta:** $1{,}36\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Ejercicio resuelto 4: el tanque de agua
Un tanque de agua está $15\ \text{m}$ por encima de un grifo, que está cerrado. ¿Cuál es la presión manométrica del agua en el grifo? Usa $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---resolution---
Con el grifo cerrado, el agua está en reposo, y la ley de Stevin vale entre la superficie del tanque y el grifo:

$$p_{man} = \mu\,g\,h = 1000\cdot 10\cdot 15 = 1{,}5\cdot 10^5\ \text{Pa}$$

Eso equivale a cerca de $1{,}5\ \text{atm}$ por encima de la presión atmosférica. Por eso, en edificios altos, los pisos más bajos tienen más presión en el agua y los más altos tienen menos: la presión solo depende del desnivel hasta la superficie libre del tanque.

**Respuesta:** $1{,}5\cdot 10^5\ \text{Pa}$.
:::

:::real_world_application Presión del agua en los pisos del edificio
Los proyectistas de edificios altos necesitan controlar la presión del agua en los grifos. En los pisos inferiores, la presión puede ser excesiva y dañar cañerías y llaves de paso, así que se instalan válvulas reductoras de presión. En los pisos superiores, la presión es baja, y a veces hace falta un sistema de bombas. Todo esto se deriva directamente de $p = \mu\,g\,h$.
:::

:::curiosity La presión arterial y el mercurio
Cuando alguien dice que su presión es "12 con 8", se refiere a $120$ y $80\ \text{mmHg}$: la máxima y la mínima presión de la sangre en las arterias, en milímetros de columna de mercurio, medidas por un aparato que es un manómetro. La unidad es herencia de la ley de Stevin aplicada al mercurio, y sigue en uso incluso con aparatos digitales.
:::
