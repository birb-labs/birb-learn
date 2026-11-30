---
title: Principio de Pascal
---

:::text
## La presión se transmite íntegramente

En un líquido en equilibrio, la presión en cada punto es $p = p_0 + \mu\,g\,h$. ¿Y si aumentamos la presión $p_0$ sobre la superficie, empujándola con un émbolo, por ejemplo? El físico y matemático francés **Blaise Pascal** (1623 a 1662) estableció el resultado:

> El aumento de presión ejercido en un punto de un líquido en equilibrio **se transmite íntegramente** a todos los puntos del líquido y a las paredes del recipiente.

Esto vale para fluidos **incompresibles** en equilibrio. Si aplicamos una presión extra $\Delta p$ en un punto, la presión en **todos** los demás puntos aumenta exactamente $\Delta p$. Es la base de todas las máquinas hidráulicas.
:::

:::text
## La prensa hidráulica

Considera dos cilindros conectados por un tubo, llenos de líquido, cada uno cerrado por un émbolo (pistón): uno de área pequeña $A_1$ y otro de área grande $A_2$. Una fuerza $F_1$ sobre el émbolo menor crea una presión en el líquido:

$$p = \frac{F_1}{A_1}$$

Por el principio de Pascal, esa misma presión actúa sobre el émbolo mayor, que recibe una fuerza $F_2$ tal que $p = F_2/A_2$. Igualando las dos presiones:

$$\boxed{\frac{F_1}{A_1} = \frac{F_2}{A_2}} \quad\Rightarrow\quad F_2 = F_1\cdot\frac{A_2}{A_1}$$

La fuerza se **multiplica** por la razón entre las áreas: con un émbolo grande $50$ veces mayor, la fuerza es $50$ veces mayor.

**No es gratis.** El líquido es incompresible: el volumen que desplaza el émbolo menor es el mismo que recibe el mayor. Si $d_1$ y $d_2$ son los desplazamientos:

$$A_1\,d_1 = A_2\,d_2 \quad\Rightarrow\quad d_2 = d_1\cdot\frac{A_1}{A_2}$$

El émbolo mayor sube **menos** en la misma proporción en que aumentó la fuerza. En una prensa ideal, el **trabajo** realizado en los dos émbolos es el mismo: $F_1\,d_1 = F_2\,d_2$, igual que en las palancas.
:::

:::solved_exercise Ejercicio resuelto 1: una prensa con razón 50
En una prensa hidráulica, el émbolo menor tiene área $100\ \text{cm}^2$ y el mayor tiene $5000\ \text{cm}^2$. ¿Qué fuerza se debe aplicar al émbolo menor para equilibrar una fuerza de $2500\ \text{N}$ en el mayor? ¿Y qué presión se establece en el líquido?
---resolution---
La razón entre las áreas es $A_2/A_1 = 5000/100 = 50$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = \frac{2500}{50} = 50\ \text{N}$$

Presión en el líquido (con el área del émbolo menor en $\text{m}^2$, $100\ \text{cm}^2 = 0{,}01\ \text{m}^2$):

$$p = \frac{F_1}{A_1} = \frac{50}{0{,}01} = 5000\ \text{Pa}$$

**Respuesta:** $50\ \text{N}$; la presión adicional en el líquido es $5000\ \text{Pa}$.
:::

:::solved_exercise Ejercicio resuelto 2: el elevador de autos
Un elevador hidráulico de taller levanta un auto de $1200\ \text{kg}$ apoyado sobre un émbolo de área $0{,}40\ \text{m}^2$. El émbolo menor, donde se aplica la fuerza, tiene área de $0{,}020\ \text{m}^2$. ¿Qué fuerza se necesita para sostener el auto? Usa $g = 10\ \text{m/s}^2$.
---resolution---
El peso del auto es $P = 1200\cdot 10 = 12\,000\ \text{N}$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = 12\,000\cdot\frac{0{,}020}{0{,}40} = 12\,000\cdot 0{,}05 = 600\ \text{N}$$

**Respuesta:** $600\ \text{N}$: el equivalente al peso de una persona de $60\ \text{kg}$ sostiene un auto de $1200\ \text{kg}$.
:::

:::simulator
La prensa hidráulica
Modifica la fuerza en el émbolo menor y las áreas de los dos émbolos. La presión en el fluido es la misma, y la fuerza en el émbolo mayor se multiplica por la razón de las áreas. Mira también cuánto se desplaza el émbolo mayor por cada centímetro del menor: la ganancia de fuerza se paga con desplazamiento.
:::

:::solved_exercise Ejercicio resuelto 3: cuánto debe bajar el émbolo menor
En el elevador del ejercicio anterior, el auto debe subir $0{,}10\ \text{m}$. ¿Cuánto debe bajar el émbolo menor? Comprueba la conservación del trabajo.
---resolution---
El volumen desplazado se conserva: $A_1\,d_1 = A_2\,d_2$.

$$d_1 = d_2\cdot\frac{A_2}{A_1} = 0{,}10\cdot\frac{0{,}40}{0{,}020} = 0{,}10\cdot 20 = 2{,}0\ \text{m}$$

Trabajo en el émbolo menor: $F_1\,d_1 = 600\cdot 2{,}0 = 1200\ \text{J}$.

Trabajo en el émbolo mayor: $F_2\,d_2 = 12\,000\cdot 0{,}10 = 1200\ \text{J}$.

Los trabajos son iguales, como debe ser en una prensa ideal.

**Respuesta:** $2{,}0\ \text{m}$.
:::

:::solved_exercise Ejercicio resuelto 4: el freno hidráulico
En el sistema de frenos de un auto, el pedal aplica una fuerza de $100\ \text{N}$ a un émbolo de $2\ \text{cm}^2$. El émbolo que actúa sobre la pastilla del freno tiene $8\ \text{cm}^2$. ¿Qué fuerza actúa en la pastilla?
---resolution---
La razón de las áreas es $8/2 = 4$. Por el principio de Pascal:

$$F_2 = F_1\cdot\frac{A_2}{A_1} = 100\cdot 4 = 400\ \text{N}$$

Los autos reales usan además un servofreno y una palanca en el pedal, que multiplican todavía más la fuerza.

**Respuesta:** $400\ \text{N}$.
:::

:::real_world_application Frenos, gatos y sillones de dentista
El principio de Pascal está en todos los sistemas hidráulicos: frenos de automóviles, gatos hidráulicos, elevadores de autos, excavadoras, prensas industriales, sillones de dentista e incluso las puertas de los autobuses. Usan el líquido para **transmitir** y **multiplicar** la fuerza, conectando la mano o el pie de quien opera con un mecanismo que exige mucha más fuerza. Se usa aceite en lugar de agua porque no se congela, no oxida las piezas y lubrica el sistema.
:::

:::curiosity El barril de Pascal
Se cuenta que Pascal demostró el poder de la presión hidrostática llenando un barril con agua y encajando en la parte superior un tubo muy fino y muy alto. Al verter solo un poco de agua en el tubo, la presión en el barril aumentó tanto que reventó. El volumen extra era pequeño, pero, por la ley de Stevin, es la altura de la columna de agua la que determina la presión, y una columna alta crea una presión enorme.
:::
