---
title: Fuerzas Concurrentes y Descomposición de Fuerzas
---

:::text
## La fuerza es un vector

Una **fuerza** es una interacción capaz de acelerar o deformar un cuerpo. Para describirla por completo no basta decir "cuánto": hay que decir también **hacia dónde**. Por eso la fuerza es una **magnitud vectorial**, con tres características:

- **módulo** (o intensidad): el valor numérico, medido en **newtons** (N);
- **dirección**: la recta a lo largo de la cual actúa (horizontal, vertical, inclinada);
- **sentido**: hacia qué lado de la recta apunta (hacia la derecha, hacia arriba etc.).

Un newton es la fuerza que da a un cuerpo de $1\ \text{kg}$ una aceleración de $1\ \text{m/s}^2$:

$$1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$$

En este capítulo de la Estática, el cuerpo estudiado es una **partícula** (punto material): un cuerpo cuyas dimensiones pueden despreciarse, de modo que todas las fuerzas actúan en el mismo punto. Las fuerzas que actúan sobre el mismo punto, o cuyas líneas de acción se cruzan en un único punto, se llaman **fuerzas concurrentes**.

Cuando varias fuerzas actúan al mismo tiempo, podemos sustituirlas por una única fuerza que produce el mismo efecto: la **fuerza resultante** $\vec F_R$.
:::

:::text
## Sumando fuerzas: la resultante

Como las fuerzas son vectores, la suma no es aritmética común: depende de los ángulos entre ellas. Los casos más importantes:

**Misma dirección y mismo sentido.** Los módulos se suman:

$$F_R = F_1 + F_2$$

**Misma dirección y sentidos opuestos.** Los módulos se restan, y la resultante apunta hacia el lado de la fuerza mayor:

$$F_R = |F_1 - F_2|$$

**Direcciones perpendiculares ($90^\circ$).** Vale el teorema de Pitágoras:

$$F_R = \sqrt{F_1^2 + F_2^2}$$

**Ángulo cualquiera $\theta$ entre las fuerzas.** Vale la **regla del paralelogramo**, que lleva a la ley de los cosenos:

$$F_R^2 = F_1^2 + F_2^2 + 2\,F_1\,F_2\cos\theta$$

Observa que, para $\theta = 0^\circ$, la fórmula da $F_R = F_1 + F_2$; para $\theta = 180^\circ$, da $F_R = |F_1 - F_2|$; y para $\theta = 90^\circ$, el término del coseno desaparece y queda Pitágoras. La fórmula general contiene todos los casos anteriores.
:::

:::solved_exercise Ejercicio resuelto 1: fuerzas perpendiculares
Dos fuerzas perpendiculares, de $6\ \text{N}$ y $8\ \text{N}$, actúan sobre una partícula. ¿Cuál es el módulo de la resultante?
---resolution---
Como las direcciones son perpendiculares, usamos Pitágoras:

$$F_R = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10\ \text{N}$$

**Respuesta:** $10\ \text{N}$.
:::

:::solved_exercise Ejercicio resuelto 2: ángulo de 60 grados
Dos fuerzas de $10\ \text{N}$ cada una forman entre sí un ángulo de $60^\circ$. Determina el módulo de la resultante.
---resolution---
Usamos la ley de los cosenos, con $\cos 60^\circ = 0{,}5$:

$$F_R^2 = 10^2 + 10^2 + 2\cdot 10\cdot 10\cdot 0{,}5 = 100 + 100 + 100 = 300$$

$$F_R = \sqrt{300} = 10\sqrt{3} \approx 17{,}3\ \text{N}$$

**Respuesta:** aproximadamente $17{,}3\ \text{N}$.
:::

:::text
## Descomposición de una fuerza

Sumar fuerzas con ángulos cualesquiera puede resultar laborioso. El método más confiable es hacer el camino inverso: **descomponer** cada fuerza en dos componentes perpendiculares, una a lo largo del eje $x$ y otra a lo largo del eje $y$.

Si una fuerza $F$ forma un ángulo $\theta$ con el eje $x$:

$$F_x = F\cos\theta \qquad\qquad F_y = F\sin\theta$$

Los valores de seno y coseno de los ángulos más usados en los ejercicios:

| Ángulo | $\sin$ | $\cos$ |
|---|---|---|
| $30^\circ$ | $0{,}5$ | $0{,}87$ |
| $37^\circ$ | $0{,}6$ | $0{,}8$ |
| $45^\circ$ | $0{,}71$ | $0{,}71$ |
| $53^\circ$ | $0{,}8$ | $0{,}6$ |
| $60^\circ$ | $0{,}87$ | $0{,}5$ |

Los ángulos de $37^\circ$ y $53^\circ$ aparecen mucho porque forman el triángulo rectángulo de lados $3$, $4$ y $5$: el cateto opuesto a $37^\circ$ vale $3$, el adyacente vale $4$ y la hipotenusa vale $5$.
:::

:::solved_exercise Ejercicio resuelto 3: componentes de una fuerza
Una fuerza de $50\ \text{N}$ forma $37^\circ$ con la horizontal. Determina sus componentes horizontal y vertical. Datos: $\sin 37^\circ = 0{,}6$ y $\cos 37^\circ = 0{,}8$.
---resolution---
$$F_x = F\cos 37^\circ = 50\cdot 0{,}8 = 40\ \text{N}$$

$$F_y = F\sin 37^\circ = 50\cdot 0{,}6 = 30\ \text{N}$$

Comprobación con Pitágoras: $\sqrt{40^2 + 30^2} = \sqrt{2500} = 50\ \text{N}$.

**Respuesta:** $F_x = 40\ \text{N}$ y $F_y = 30\ \text{N}$.
:::

:::text
## Método general para hallar la resultante

1. Elige dos ejes perpendiculares, $x$ e $y$, de modo que el mayor número posible de fuerzas quede sobre ellos.
2. Descompón cada fuerza inclinada en $F_x$ y $F_y$, con los signos correctos (positivo hacia la derecha y hacia arriba, negativo hacia la izquierda y hacia abajo).
3. Suma las componentes de cada eje:

$$R_x = \sum F_x \qquad\qquad R_y = \sum F_y$$

4. Calcula el módulo de la resultante y el ángulo que forma con el eje $x$:

$$F_R = \sqrt{R_x^2 + R_y^2} \qquad\qquad \tan\alpha = \frac{R_y}{R_x}$$
:::

:::simulator
Tres fuerzas concurrentes en un punto
Cambia la intensidad y el ángulo de cada fuerza y observa la resultante, dibujada con trazos. Con tres fuerzas iguales separadas por 120 grados la resultante es nula. Prueba a dejar una de ellas más fuerte y verás aparecer la resultante.
:::

:::solved_exercise Ejercicio resuelto 4: tres fuerzas en un punto
Sobre una partícula actúan tres fuerzas: $F_1 = 10\ \text{N}$ hacia la derecha, $F_2 = 10\ \text{N}$ hacia arriba y $F_3 = 20\ \text{N}$ hacia la izquierda. Determina el módulo de la resultante.
---resolution---
Tomando como positivo el sentido hacia la derecha y hacia arriba:

$$R_x = 10 - 20 = -10\ \text{N} \qquad\qquad R_y = 10\ \text{N}$$

$$F_R = \sqrt{(-10)^2 + 10^2} = \sqrt{200} = 10\sqrt{2} \approx 14{,}1\ \text{N}$$

El signo negativo de $R_x$ indica que la resultante apunta hacia la izquierda y hacia arriba, a $45^\circ$ con la horizontal, pues $|R_x| = |R_y|$.

**Respuesta:** aproximadamente $14{,}1\ \text{N}$.
:::

:::real_world_application Remolcadores y la cinchada
Para maniobrar un barco enorme dentro de un puerto, dos remolcadores tiran por cables que forman un ángulo entre sí. Lo que importa para el barco es la **resultante** de las dos tensiones: cuanto mayor el ángulo entre los cables, menor la parte útil de la fuerza, porque las componentes laterales se anulan parcialmente y solo la componente en la dirección deseada realiza el trabajo. Es la misma idea de la cinchada: dos equipos tirando en sentidos opuestos producen una resultante pequeña, aunque cada uno haga mucha fuerza.
:::

:::curiosity El paralelogramo de fuerzas es antiguo
La regla del paralelogramo para sumar fuerzas fue usada por el matemático e ingeniero flamenco **Simon Stevin** a fines del siglo XVI, mucho antes de que Newton publicara sus leyes. El mismo Stevin también dio nombre a la ley de la presión en los líquidos que estudiarás más adelante, en la Hidrostática.
:::
