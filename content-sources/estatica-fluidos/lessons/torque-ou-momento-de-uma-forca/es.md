---
title: Torque o Momento de una Fuerza
---

:::text
## Por qué la puerta se abre más fácil en la manija

Si intentas abrir una puerta empujándola cerca de las bisagras, necesitarás mucha fuerza. Empujando en la manija, lejos de las bisagras, casi no haces esfuerzo. La fuerza es la misma en naturaleza, pero el **efecto de hacer girar** el cuerpo es diferente. Ese efecto de rotación se mide con el **torque**, también llamado **momento de una fuerza**.

Hasta aquí, tratamos los cuerpos como partículas: para ellos, basta con que la resultante sea nula. Un **cuerpo extenso**, en cambio, tiene dimensiones que importan. Puede tener resultante nula y aun así **girar**, porque las fuerzas actúan en puntos diferentes. Para estudiar la rotación, necesitamos una nueva magnitud.
:::

:::text
## Definición de torque

El torque de una fuerza $\vec F$ respecto de un punto $O$ (el **polo**, o eje de rotación) es:

$$M = F\cdot d$$

donde $d$ es el **brazo de la fuerza**: la menor distancia entre el polo y la **línea de acción** de la fuerza, medida perpendicularmente a ella.

Si la fuerza forma un ángulo $\theta$ con la recta que une el polo con el punto de aplicación y $r$ es esa distancia:

$$M = F\cdot r\cdot\sin\theta$$

Casos importantes:

- $\theta = 90^\circ$: la fuerza es perpendicular a la barra, y el torque es máximo: $M = F\,r$;
- $\theta = 0^\circ$ o $180^\circ$: la línea de acción pasa por el polo, el brazo es nulo y el torque es **cero**.

La unidad en el SI es el **newton-metro** ($\text{N}\cdot\text{m}$). Aunque dimensionalmente es igual al julio, el torque **no es energía**: usamos $\text{N}\cdot\text{m}$ justamente para no confundirlos.

**Signo del torque.** Por convención, los torques que tienden a hacer girar el cuerpo en sentido **antihorario** son positivos, y los de sentido **horario** son negativos. El torque resultante es la **suma algebraica** de los torques de cada fuerza.
:::

:::solved_exercise Ejercicio resuelto 1: llave de cruz
Para aflojar una tuerca, una persona aplica una fuerza de $100\ \text{N}$, perpendicular al mango de una llave, a $0{,}30\ \text{m}$ del eje de la tuerca. (a) ¿Cuál es el torque aplicado? (b) ¿Cuál sería el torque si la misma fuerza formara $30^\circ$ con el mango?
---resolution---
**(a)** La fuerza es perpendicular al mango, entonces el brazo es el propio largo:

$$M = F\cdot d = 100\cdot 0{,}30 = 30\ \text{N}\cdot\text{m}$$

**(b)** Con $\theta = 30^\circ$ entre la fuerza y el mango:

$$M = F\,r\sin\theta = 100\cdot 0{,}30\cdot 0{,}5 = 15\ \text{N}\cdot\text{m}$$

**Respuesta:** (a) $30\ \text{N}\cdot\text{m}$; (b) $15\ \text{N}\cdot\text{m}$. Inclinar la fuerza redujo el torque a la mitad.
:::

:::simulator
Torque de una fuerza sobre una barra
La barra gira en torno al apoyo central. La fuerza aplicada produce un torque antihorario, y la carga del otro lado, un torque horario. Varía la fuerza, el brazo y el ángulo, y observa cómo el torque de la fuerza cambia con el seno del ángulo.
:::

:::solved_exercise Ejercicio resuelto 2: el poder del brazo de palanca
Para abrir una puerta, se necesita un torque de $18\ \text{N}\cdot\text{m}$ respecto de las bisagras. ¿Qué fuerza perpendicular se necesita si se aplica (a) en la manija, a $0{,}90\ \text{m}$ de las bisagras, y (b) a $0{,}10\ \text{m}$ de las bisagras?
---resolution---
En ambos casos, $M = F\cdot d$, luego $F = M/d$.

**(a)** $F = \dfrac{18}{0{,}90} = 20\ \text{N}$

**(b)** $F = \dfrac{18}{0{,}10} = 180\ \text{N}$

**Respuesta:** $20\ \text{N}$ en la manija y $180\ \text{N}$ cerca de las bisagras: nueve veces más, porque el brazo es nueve veces menor.
:::

:::text
## Torque resultante y par de fuerzas

Cuando varias fuerzas actúan sobre un cuerpo, el torque resultante respecto de un polo es la suma algebraica:

$$M_R = M_1 + M_2 + M_3 + \dots$$

Un caso especial es el **par de fuerzas**: dos fuerzas de igual módulo, misma dirección y **sentidos opuestos**, aplicadas en puntos diferentes. La resultante de las fuerzas es nula, pero producen torque. Es lo que hacemos al girar el volante de un auto con las dos manos o al abrir un grifo: el cuerpo gira sin ser empujado hacia ningún lado. Para dos fuerzas de módulo $F$ separadas por una distancia $d$, el torque del par vale $M = F\,d$, y es el mismo respecto de cualquier polo.
:::

:::solved_exercise Ejercicio resuelto 3: torque de varias fuerzas
Una barra está sujeta por un eje en el punto $O$. Una fuerza de $20\ \text{N}$, perpendicular a la barra, actúa a $0{,}5\ \text{m}$ de $O$ y tiende a hacerla girar en sentido antihorario. Otra fuerza, de $10\ \text{N}$, también perpendicular a la barra, actúa a $1{,}5\ \text{m}$ de $O$ en sentido horario. ¿Cuál es el torque resultante respecto de $O$ y hacia qué lado tiende a girar la barra?
---resolution---
Convencionando antihorario como positivo:

$$M_1 = +20\cdot 0{,}5 = +10\ \text{N}\cdot\text{m}$$

$$M_2 = -10\cdot 1{,}5 = -15\ \text{N}\cdot\text{m}$$

$$M_R = 10 - 15 = -5\ \text{N}\cdot\text{m}$$

El signo negativo indica sentido horario.

**Respuesta:** $5\ \text{N}\cdot\text{m}$ en sentido horario: la barra tiende a girar en sentido horario.
:::

:::real_world_application Herramientas de mango largo
Las llaves de cruz, las llaves de boca y las palancas tienen mangos largos a propósito: cuanto mayor el brazo, menor la fuerza necesaria para producir el mismo torque. Los mecánicos a veces encajan un caño en el mango de la llave para aflojar una tuerca atascada: al aumentar el brazo, el mismo esfuerzo produce un torque mucho mayor. Lo mismo vale para los pedales de bicicleta, las manivelas y las manijas ubicadas en el lado opuesto a las bisagras.
:::

:::curiosity Dame un punto de apoyo
Se atribuye a Arquímedes de Siracusa la frase "dame un punto de apoyo y moveré el mundo". Exageraciones aparte, resume el principio del torque: con un brazo suficientemente largo, una fuerza pequeña produce un torque enorme. En la práctica, para mover la Tierra con una palanca haría falta un brazo de longitud astronómica y un desplazamiento que llevaría una eternidad, pero la idea detrás de la frase es la que usamos todos los días en tijeras, grifos y martillos.
:::
