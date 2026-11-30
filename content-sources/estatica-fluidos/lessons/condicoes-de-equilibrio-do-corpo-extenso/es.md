---
title: Condiciones de Equilibrio de un Cuerpo Extenso
---

:::text
## Dos condiciones, no una

Para una partícula, el equilibrio exige solo que la resultante de las fuerzas sea nula. Un **cuerpo extenso** puede tener resultante nula y aun así girar: piensa en una barra sobre la cual actúan dos fuerzas iguales y opuestas aplicadas en puntos diferentes (un par de fuerzas). Por eso, el equilibrio de un cuerpo extenso exige **dos condiciones simultáneas**:

**1.ª condición (equilibrio de traslación):** la resultante de las fuerzas es nula.

$$\sum \vec F = \vec 0 \qquad\Longleftrightarrow\qquad \sum F_x = 0 \quad\text{y}\quad \sum F_y = 0$$

**2.ª condición (equilibrio de rotación):** la suma de los torques respecto de **cualquier** punto es nula.

$$\sum M = 0$$

Si las dos condiciones se cumplen, el cuerpo está en reposo (equilibrio estático) o solo en traslación uniforme, sin girar o girando con velocidad angular constante.
:::

:::text
## Cómo elegir el polo

La segunda condición vale para **cualquier** punto elegido como polo, y esa libertad es una herramienta poderosa. El truco es elegir el polo en un punto por el que pasan **fuerzas desconocidas**: el torque de esas fuerzas respecto de ese punto es cero (brazo nulo), y desaparecen de la ecuación.

## Guía de resolución

1. Haz el diagrama con **todas** las fuerzas: pesos (aplicados en el centro de gravedad), normales, tensiones, reacciones de articulaciones.
2. Elige un polo estratégico (por ejemplo, el punto de apoyo de una incógnita).
3. Escribe $\sum M = 0$ y resuelve para una incógnita.
4. Escribe $\sum F_x = 0$ y $\sum F_y = 0$ para hallar las demás.
:::

:::solved_exercise Ejercicio resuelto 1: el subibaja
En un subibaja de masa despreciable, un niño de $30\ \text{kg}$ se sienta a $2{,}0\ \text{m}$ del apoyo. ¿A qué distancia del apoyo, del otro lado, debe sentarse un niño de $40\ \text{kg}$ para que el subibaja quede en equilibrio? ¿Cuál es la fuerza que ejerce el apoyo? Dato: $g = 10\ \text{m/s}^2$.
---resolution---
Los pesos son $P_1 = 300\ \text{N}$ y $P_2 = 400\ \text{N}$. Tomando el apoyo como polo, la normal del apoyo no produce torque. Equilibrio de rotación:

$$P_1\cdot 2{,}0 = P_2\cdot x \quad\Rightarrow\quad 300\cdot 2{,}0 = 400\cdot x \quad\Rightarrow\quad x = 1{,}5\ \text{m}$$

Equilibrio de traslación: el apoyo sostiene los dos pesos:

$$N = P_1 + P_2 = 300 + 400 = 700\ \text{N}$$

**Respuesta:** $1{,}5\ \text{m}$ del apoyo; el apoyo ejerce $700\ \text{N}$.
:::

:::solved_exercise Ejercicio resuelto 2: viga apoyada en los extremos
Una viga homogénea horizontal de $6\ \text{m}$ y peso $300\ \text{N}$ está apoyada en sus dos extremos, $A$ y $B$. Se coloca una carga de $150\ \text{N}$ a $2\ \text{m}$ del extremo $A$. Determina las fuerzas de reacción en los apoyos.
---resolution---
El peso de la viga actúa en su centro, a $3\ \text{m}$ de $A$. Tomando $A$ como polo (la reacción $N_A$ desaparece de la ecuación de torques) y considerando positivo el sentido antihorario, la reacción $N_B$ (hacia arriba, a $6\ \text{m}$) es la única fuerza que hace girar la viga en ese sentido:

$$N_B\cdot 6 - 300\cdot 3 - 150\cdot 2 = 0 \quad\Rightarrow\quad 6\,N_B = 900 + 300 = 1200 \quad\Rightarrow\quad N_B = 200\ \text{N}$$

Equilibrio de traslación en la vertical:

$$N_A + N_B = 300 + 150 \quad\Rightarrow\quad N_A = 450 - 200 = 250\ \text{N}$$

**Respuesta:** $N_A = 250\ \text{N}$ y $N_B = 200\ \text{N}$. El apoyo más cercano a la carga soporta más peso, como era de esperar.
:::

:::simulator
Equilibrio de rotación en una barra
Ajusta la fuerza aplicada y la carga hasta que el torque resultante sea nulo, que es la segunda condición de equilibrio. Observa que más de una combinación de valores lleva al equilibrio: lo que importa es que los torques se compensen.
:::

:::solved_exercise Ejercicio resuelto 3: barra articulada en la pared
Una barra homogénea horizontal, de $2\ \text{m}$ y peso $100\ \text{N}$, está sujeta a la pared por una articulación (bisagra) en un extremo. En el otro extremo, un cable sujeto a la pared, por encima de la articulación, forma $30^\circ$ con la barra y la mantiene horizontal. Determina la tensión en el cable y las componentes de la reacción de la articulación. Datos: $\sin 30^\circ = 0{,}5$ y $\cos 30^\circ \approx 0{,}87$.
---resolution---
Tomamos la articulación como polo: su reacción no produce torque. El peso actúa en el centro de la barra, a $1\ \text{m}$ de la articulación. Solo la componente **vertical** de la tensión, $T\sin 30^\circ$, tiene torque (la componente horizontal pasa por el polo):

$$T\sin 30^\circ\cdot 2 = 100\cdot 1 \quad\Rightarrow\quad T\cdot 0{,}5\cdot 2 = 100 \quad\Rightarrow\quad T = 100\ \text{N}$$

Equilibrio horizontal: la componente horizontal de la tensión, $T\cos 30^\circ \approx 87\ \text{N}$, que tira de la barra hacia la pared, es equilibrada por la componente horizontal de la reacción, que apunta hacia afuera de la pared:

$$R_x = T\cos 30^\circ \approx 87\ \text{N}$$

Equilibrio vertical: la componente vertical de la tensión, $T\sin 30^\circ = 50\ \text{N}$, sostiene la mitad del peso, y la articulación sostiene el resto:

$$R_y + 50 = 100 \quad\Rightarrow\quad R_y = 50\ \text{N}$$

**Respuesta:** $T = 100\ \text{N}$, $R_x \approx 87\ \text{N}$ y $R_y = 50\ \text{N}$.
:::

:::real_world_application Grúas, puentes y estantes
Todo proyecto de estructura aplica las dos condiciones de equilibrio. Una grúa usa un contrapeso para que el torque de la carga izada quede compensado, evitando el vuelco. En un puente, cada pilar se dimensiona para soportar la reacción calculada exactamente como en la viga del Ejercicio 2. Y en un simple estante sujeto por dos ménsulas, la ménsula inclinada trabaja bajo tensión para equilibrar el torque del peso de los objetos apoyados.
:::

:::curiosity Cualquier punto sirve, pero algunos facilitan
Un hecho que sorprende al principio: la condición $\sum M = 0$ vale para **cualquier** polo, aunque el punto elegido esté fuera del cuerpo. Si el cuerpo está en equilibrio, la suma de los torques es nula respecto de todos los puntos del espacio. En la práctica, elegimos el polo que elimina el mayor número de incógnitas. Resolver el Ejercicio 3 con el polo en el otro extremo, por ejemplo, daría el mismo resultado, solo que con muchas más cuentas.
:::
