---
title: Equilibrio de la Partícula
---

:::text
## Qué es el equilibrio

Una partícula (punto material) está en **equilibrio** cuando la **resultante** de todas las fuerzas que actúan sobre ella es nula:

$$\vec F_R = \vec 0$$

Por la 1.ª ley de Newton, esto significa que la partícula no cambia su velocidad. Hay dos casos:

- **equilibrio estático**: la partícula está en **reposo** ($v = 0$);
- **equilibrio dinámico**: la partícula se mueve con **movimiento rectilíneo uniforme** (velocidad constante y distinta de cero).

En la Estática, el foco es el equilibrio estático. La condición vectorial $\vec F_R = \vec 0$ se traduce, en componentes, en dos ecuaciones escalares:

$$\sum F_x = 0 \qquad\qquad \sum F_y = 0$$

En otras palabras: las fuerzas hacia la derecha equilibran las fuerzas hacia la izquierda, y las fuerzas hacia arriba equilibran las fuerzas hacia abajo.
:::

:::text
## Las fuerzas que suelen aparecer

- **Peso** ($\vec P$): atracción de la Tierra, vertical hacia abajo, $P = m\,g$. En este curso, usamos $g = 10\ \text{m/s}^2$.
- **Normal** ($\vec N$): fuerza de contacto de una superficie, siempre **perpendicular** a ella.
- **Tensión** ($\vec T$): fuerza ejercida por un hilo, cuerda o cable tensado. En un hilo ideal (masa despreciable e inextensible), la tensión tiene el mismo valor en toda la extensión del hilo, y el hilo solo **tira**, nunca empuja.
- **Fuerza elástica** ($\vec F_{el}$): fuerza de un resorte, $F_{el} = k\,x$.
- **Rozamiento** ($\vec F_{r}$): fuerza de contacto paralela a la superficie, que se opone al deslizamiento.

## Guía para resolver problemas de equilibrio

1. Aísla la partícula (el nudo, el cuerpo) y dibuja **todas** las fuerzas que actúan sobre ella: el llamado **diagrama de cuerpo libre**.
2. Elige los ejes $x$ e $y$ y descompón las fuerzas inclinadas.
3. Escribe $\sum F_x = 0$ y $\sum F_y = 0$.
4. Resuelve el sistema para las incógnitas.
:::

:::solved_exercise Ejercicio resuelto 1: cuerpo colgado de un hilo
Un cuerpo de $5\ \text{kg}$ está en reposo, colgado de un hilo vertical. Adoptando $g = 10\ \text{m/s}^2$, ¿cuál es la tensión en el hilo?
---resolution---
El cuerpo está en equilibrio, y las únicas fuerzas son el peso (hacia abajo) y la tensión (hacia arriba):

$$T - P = 0 \quad\Rightarrow\quad T = P = m\,g = 5\cdot 10 = 50\ \text{N}$$

**Respuesta:** $50\ \text{N}$.
:::

:::text
## Cuerpo en un plano inclinado

En un plano inclinado de ángulo $\theta$, conviene elegir un eje **paralelo** al plano y otro **perpendicular** a él. El peso se descompone entonces en:

$$P_x = P\sin\theta \quad\text{(paralela al plano)} \qquad\qquad P_y = P\cos\theta \quad\text{(perpendicular al plano)}$$

La normal equilibra $P_y$, es decir, $N = P\cos\theta$. Si el cuerpo se mantiene en reposo con un hilo paralelo al plano (sin rozamiento), la tensión equilibra $P_x$:

$$T = P\sin\theta$$
:::

:::solved_exercise Ejercicio resuelto 2: plano inclinado sin rozamiento
Un bloque de $10\ \text{kg}$ se mantiene en reposo sobre un plano inclinado liso de $30^\circ$, sujeto por un hilo paralelo al plano. Determina la tensión en el hilo y la normal. Datos: $g = 10\ \text{m/s}^2$, $\sin 30^\circ = 0{,}5$ y $\cos 30^\circ \approx 0{,}87$.
---resolution---
El peso vale $P = 10\cdot 10 = 100\ \text{N}$.

Eje paralelo al plano:

$$T = P\sin 30^\circ = 100\cdot 0{,}5 = 50\ \text{N}$$

Eje perpendicular al plano:

$$N = P\cos 30^\circ \approx 100\cdot 0{,}87 = 87\ \text{N}$$

**Respuesta:** $T = 50\ \text{N}$ y $N \approx 87\ \text{N}$.
:::

:::text
## Hilos inclinados y el nudo

El caso clásico es el de un cuerpo colgado de **dos hilos** que forman ángulos con la horizontal. Para cada hilo inclinado, la tensión se descompone:

$$T_x = T\cos\theta \qquad\qquad T_y = T\sin\theta$$

Las componentes verticales de las tensiones sostienen el peso, y las componentes horizontales se equilibran entre sí. Un detalle importante: cuanto **menor** el ángulo del hilo con la horizontal, **mayor** la tensión necesaria para sostener el mismo peso, porque cada hilo contribuye menos al sostén vertical.
:::

:::solved_exercise Ejercicio resuelto 3: lámpara colgada de dos hilos
Una lámpara de $20\ \text{kg}$ está sostenida por dos hilos iguales, cada uno formando $30^\circ$ con la horizontal. Determina la tensión en cada hilo. Dato: $g = 10\ \text{m/s}^2$.
---resolution---
El peso de la lámpara es $P = 20\cdot 10 = 200\ \text{N}$. Por simetría, las tensiones son iguales ($T$), y las componentes horizontales se anulan.

En la vertical, las dos componentes verticales sostienen el peso:

$$2\,T\sin 30^\circ = P \quad\Rightarrow\quad 2\,T\cdot 0{,}5 = 200 \quad\Rightarrow\quad T = 200\ \text{N}$$

Cada hilo soporta una tensión igual al peso total de la lámpara, aunque cada uno solo sostenga la mitad en la vertical: el ángulo pequeño "desperdicia" fuerza en la horizontal.

**Respuesta:** $200\ \text{N}$ en cada hilo.
:::

:::solved_exercise Ejercicio resuelto 4: el nudo con tres hilos
Un cuerpo de $6\ \text{kg}$ cuelga de un nudo, donde se unen un hilo sujeto al techo, que forma $37^\circ$ con la horizontal, y un hilo horizontal sujeto a la pared. Calcula la tensión en cada hilo. Datos: $g = 10\ \text{m/s}^2$, $\sin 37^\circ = 0{,}6$ y $\cos 37^\circ = 0{,}8$.
---resolution---
El peso vale $P = 6\cdot 10 = 60\ \text{N}$. Llamemos $T_1$ a la tensión en el hilo inclinado y $T_2$ a la del hilo horizontal. El hilo que sostiene el cuerpo tiene tensión $P$, que tira del nudo hacia abajo.

Vertical (solo $T_1$ tiene componente vertical hacia arriba):

$$T_1\sin 37^\circ = P \quad\Rightarrow\quad T_1\cdot 0{,}6 = 60 \quad\Rightarrow\quad T_1 = 100\ \text{N}$$

Horizontal (la componente horizontal de $T_1$ es equilibrada por $T_2$):

$$T_2 = T_1\cos 37^\circ = 100\cdot 0{,}8 = 80\ \text{N}$$

**Respuesta:** $T_1 = 100\ \text{N}$ y $T_2 = 80\ \text{N}$.
:::

:::simulator
El equilibrio de un nudo
Tres fuerzas actúan sobre un nudo. Ajusta las intensidades y los ángulos hasta que la resultante se anule y el punto quede en equilibrio. Compara con el Ejercicio 4: las componentes verticales y horizontales deben equilibrarse por separado.
:::

:::curiosity Por qué una cuerda de tender nunca queda totalmente recta
Si estiras un hilo con una prenda colgada en el medio, siempre forma una pequeña "V". No es falta de fuerza: es física. Para que el hilo sostenga el peso, la componente vertical de la tensión debe valer la mitad del peso, es decir, $T\sin\theta = P/2$. Cuando el hilo queda casi horizontal ($\theta \to 0$), $\sin\theta \to 0$ y la tensión necesaria crece sin límite. Por eso ningún hilo, por más fuerte que sea, consigue quedar perfectamente horizontal sosteniendo un peso.
:::

:::real_world_application Semáforos y luminarias suspendidas
Un semáforo colgado en medio de un cable entre dos postes es un problema de equilibrio de partícula. El ingeniero calcula la tensión en el cable a partir del peso del semáforo y del ángulo que el cable forma con la horizontal, y elige un cable lo bastante resistente para soportarla con holgura. Cuanto más tenso el cable, mayor la tensión, lo que explica por qué los cables de sostén usan una flecha (curvatura) calculada.
:::
