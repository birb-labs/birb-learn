:::question hid-11
Un lago está expuesto a la atmósfera, con $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$. ¿Cuál es la presión absoluta, en pascales, en un punto a $15\ \text{m}$ de profundidad? Usa $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---hints---
- La presión absoluta suma la presión que actúa en la superficie y la presión de la columna de líquido.
- Ley de Stevin: $p = p_0 + \mu\,g\,h$.
- Calcula $\mu\,g\,h = 1000\cdot 10\cdot 15$ y suma $p_0$.
---resolution---
$$p = p_0 + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 15 = 1{,}0\cdot 10^5 + 1{,}5\cdot 10^5 = 2{,}5\cdot 10^5\ \text{Pa}$$

**Respuesta:** $2{,}5\cdot 10^5\ \text{Pa}$.
:::

:::question hid-12
Un buzo desciende de $5\ \text{m}$ a $25\ \text{m}$ de profundidad en el agua ($\mu = 1000\ \text{kg/m}^3$). ¿Cuánto aumenta la presión sobre él, en pascales? Usa $g = 10\ \text{m/s}^2$.
---hints---
- No necesitas la presión en la superficie: la ley de Stevin da directamente la diferencia de presión.
- $\Delta p = \mu\,g\,\Delta h$, con $\Delta h$ la diferencia de profundidad.
- $\Delta h = 25 - 5 = 20\ \text{m}$. Multiplica por $\mu\,g = 10\,000$.
---resolution---
$$\Delta p = \mu\,g\,\Delta h = 1000\cdot 10\cdot (25 - 5) = 2{,}0\cdot 10^5\ \text{Pa}$$

**Respuesta:** $2{,}0\cdot 10^5\ \text{Pa}$.
:::

:::question hid-13
En un tanque con aceite de densidad $800\ \text{kg/m}^3$, un punto $B$ está $3\ \text{m}$ por debajo de un punto $A$. ¿Cuál es la diferencia de presión $p_B - p_A$, en pascales? Usa $g = 10\ \text{m/s}^2$.
---hints---
- Los dos puntos están en el mismo líquido en equilibrio.
- $p_B - p_A = \mu\,g\,\Delta h$.
- $800\cdot 10 = 8000$. Multiplica por $3$.
---resolution---
$$p_B - p_A = \mu\,g\,\Delta h = 800\cdot 10\cdot 3 = 24\,000\ \text{Pa}$$

**Respuesta:** $2{,}4\cdot 10^4\ \text{Pa}$.
:::

:::question hid-14
Dos puntos en el interior de un mismo líquido homogéneo en equilibrio están a la misma altura. Podemos afirmar que:
---options---
- el punto más cercano a la pared tiene mayor presión.
- los dos puntos tienen la misma presión.
- el punto más alejado del centro tiene mayor presión.
- la presión depende de la masa del recipiente.
---hints---
- La ley de Stevin relaciona la diferencia de presión con la diferencia de profundidad.
- $\Delta p = \mu\,g\,\Delta h$. ¿Qué ocurre cuando $\Delta h = 0$?
- Si la diferencia de profundidad es nula, la diferencia de presión también lo es.
---resolution---
Por la ley de Stevin, $\Delta p = \mu\,g\,\Delta h$. En la misma horizontal, $\Delta h = 0$, entonces $\Delta p = 0$: la presión es la misma. Por eso la superficie de un líquido en reposo es horizontal.

**Respuesta:** los dos puntos tienen la misma presión.
:::

:::question hid-15
En un tubo en U abierto, hay agua ($1000\ \text{kg/m}^3$) y aceite, que no se mezclan. Medidas desde la superficie de separación, la columna de agua tiene $16\ \text{cm}$ y la de aceite tiene $20\ \text{cm}$. ¿Cuál es la densidad del aceite, en $\text{kg/m}^3$?
---hints---
- Elige el nivel de la superficie de separación: los puntos a ese nivel, en un mismo líquido continuo, tienen la misma presión.
- Las presiones de las dos columnas se igualan: $\mu_1\,h_1 = \mu_2\,h_2$.
- $1000\cdot 16 = \mu_{aceite}\cdot 20$. Despeja $\mu_{aceite}$.
---resolution---
$$\mu_{agua}\,h_{agua} = \mu_{aceite}\,h_{aceite} \quad\Rightarrow\quad 1000\cdot 16 = \mu_{aceite}\cdot 20 \quad\Rightarrow\quad \mu_{aceite} = 800\ \text{kg/m}^3$$

**Respuesta:** $800\ \text{kg/m}^3$.
:::

:::question hid-16
Un manómetro de tubo en U abierto contiene agua. Una rama está conectada a un recipiente con gas, y el nivel del agua en la rama abierta está $0{,}80\ \text{m}$ **por encima** del nivel en la rama del gas. Siendo $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, ¿cuál es la presión del gas, en pascales? Usa $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---hints---
- Si el líquido está más alto en la rama abierta, el gas empuja el líquido con más fuerza que la atmósfera.
- Entonces $p_{gas} = p_{atm} + \mu\,g\,h$.
- $\mu\,g\,h = 1000\cdot 10\cdot 0{,}80 = 8000$. Suma la presión atmosférica.
---resolution---
El nivel más alto en la rama abierta indica que el gas tiene presión **mayor** que la atmosférica:

$$p_{gas} = p_{atm} + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 0{,}80 = 1{,}08\cdot 10^5\ \text{Pa}$$

**Respuesta:** $1{,}08\cdot 10^5\ \text{Pa}$.
:::

:::question hid-17
Un tanque de agua está $20\ \text{m}$ por encima de un grifo cerrado. ¿Cuál es la presión manométrica del agua en el grifo, en pascales? Usa $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---hints---
- Con el grifo cerrado, el agua está en reposo, y la ley de Stevin vale.
- La presión manométrica es la parte debida solo a la columna de agua: $\mu\,g\,h$.
- Multiplica $1000\cdot 10\cdot 20$.
---resolution---
$$p_{man} = \mu\,g\,h = 1000\cdot 10\cdot 20 = 2{,}0\cdot 10^5\ \text{Pa}$$

**Respuesta:** $2{,}0\cdot 10^5\ \text{Pa}$.
:::

:::question hid-18
¿Cuál es la presión absoluta, en pascales, en un submarino a $50\ \text{m}$ de profundidad en el mar? Usa $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$, $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---hints---
- La presión absoluta es la total: la de la atmósfera más la del líquido.
- $p = p_0 + \mu\,g\,h$.
- $\mu\,g\,h = 1000\cdot 10\cdot 50 = 500\,000$. Falta sumar $p_0$.
---resolution---
$$p = p_0 + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 50 = 1{,}0\cdot 10^5 + 5{,}0\cdot 10^5 = 6{,}0\cdot 10^5\ \text{Pa}$$

**Respuesta:** $6{,}0\cdot 10^5\ \text{Pa}$.
:::

:::question hid-19
Verdadero o falso: en un líquido en equilibrio, la presión aumenta linealmente con la profundidad, en la razón $\mu\,g$ por metro.
---hints---
- Considera el gráfico de la presión en función de la profundidad, dado por la ley de Stevin.
- $p = p_0 + \mu\,g\,h$ es una función de primer grado en $h$.
- El coeficiente de $h$ es $\mu\,g$: cada metro más de profundidad agrega esa cantidad de presión.
---resolution---
La ley de Stevin dice que $p = p_0 + \mu\,g\,h$. En función de $h$, es una recta con pendiente $\mu\,g$: la presión crece linealmente, y cada metro adicional de profundidad agrega $\mu\,g$ pascales (cerca de $10\,000\ \text{Pa}$ para el agua).

**Respuesta:** verdadero.
:::

:::question hid-20
Ordena los pasos para descubrir la densidad de un líquido desconocido en un tubo en U con agua, en el orden en que deben hacerse.
---options---
- Marcar la superficie de separación entre los dos líquidos.
- Medir la altura de cada columna sobre esa superficie.
- Igualar las presiones al nivel de la superficie de separación: $\mu_1\,h_1 = \mu_2\,h_2$.
- Despejar la densidad desconocida y calcular.
---hints---
- Primero hay que definir dónde se compararán las presiones.
- Antes de plantear la ecuación, necesitas los datos medidos. Después viene la ecuación y, por último, la cuenta.
- El orden es: marcar el nivel de comparación, medir, escribir la igualdad de presiones y solo entonces despejar la incógnita.
---resolution---
Primero se identifica el nivel de comparación (la superficie de separación), después se miden las alturas de las dos columnas, a continuación se iguala la presión en ese nivel ($\mu_1\,h_1 = \mu_2\,h_2$) y, por último, se despeja la densidad desconocida.
:::
