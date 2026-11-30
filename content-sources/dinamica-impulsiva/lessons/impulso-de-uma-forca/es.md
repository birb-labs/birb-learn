---
title: Impulso de una Fuerza
---

:::text
## Fuerzas de corta duración

Cuando un jugador patea una pelota, la pelota y el botín permanecen en contacto solo unas centésimas de segundo. En ese intervalo muy corto, la fuerza es muy intensa y varía mucho: empieza en cero, sube hasta un valor máximo y vuelve a cero. En un bate de béisbol, en una raqueta de tenis o en un choque de autos ocurre lo mismo: fuerzas **grandes** que actúan durante tiempos **muy cortos**.

Para tratar este tipo de situación, en la que es difícil medir la fuerza instante a instante, la física usa una magnitud que combina la **intensidad** de la fuerza con el **tiempo** durante el cual actúa: el **impulso**.
:::

:::text
## Definición de impulso

Para una fuerza **constante** $\vec F$ que actúa durante un intervalo de tiempo $\Delta t$, el impulso es:

$$\vec I = \vec F\cdot\Delta t$$

- El impulso es una magnitud **vectorial**, con la misma dirección y el mismo sentido que la fuerza (ya que $\Delta t > 0$).
- En el SI, la unidad es el **newton-segundo** ($\text{N}\cdot\text{s}$). Veremos que equivale a $\text{kg}\cdot\text{m/s}$, la unidad de la cantidad de movimiento.
- El módulo del impulso crece con la intensidad de la fuerza **y** con el tiempo de actuación: una fuerza pequeña que actúa durante mucho tiempo puede tener el mismo impulso que una fuerza grande que actúa durante poco tiempo.

**Fuerza variable.** Cuando la fuerza varía con el tiempo, como en un choque, el impulso se mide por el **área bajo la gráfica** $F \times t$ entre los instantes inicial y final:

$$I = \text{área bajo la curva } F \times t$$

Si conviene trabajar con un valor constante, definimos la **fuerza media** $F_m$ como aquella que, actuando durante el mismo $\Delta t$, produciría el mismo impulso: $I = F_m\,\Delta t$.
:::

:::solved_exercise Ejercicio resuelto 1: fuerza constante
Una fuerza constante de $50\ \text{N}$ actúa sobre un cuerpo durante $0{,}20\ \text{s}$. ¿Cuál es el módulo del impulso?
---resolution---
$$I = F\cdot\Delta t = 50\cdot 0{,}20 = 10\ \text{N}\cdot\text{s}$$

**Respuesta:** $10\ \text{N}\cdot\text{s}$, con la dirección y el sentido de la fuerza.
:::

:::solved_exercise Ejercicio resuelto 2: fuerza variable
En un choque, la fuerza sobre una pelota crece linealmente de $0$ a $100\ \text{N}$ en $0{,}10\ \text{s}$ y luego disminuye linealmente hasta $0$ en otros $0{,}10\ \text{s}$. Determina el impulso y la fuerza media durante los $0{,}20\ \text{s}$ de contacto.
---resolution---
La gráfica $F \times t$ es un triángulo de base $0{,}20\ \text{s}$ y altura $100\ \text{N}$. El impulso es el área del triángulo:

$$I = \frac{1}{2}\cdot 0{,}20\cdot 100 = 10\ \text{N}\cdot\text{s}$$

La fuerza media es el impulso dividido entre el tiempo:

$$F_m = \frac{I}{\Delta t} = \frac{10}{0{,}20} = 50\ \text{N}$$

**Respuesta:** $I = 10\ \text{N}\cdot\text{s}$ y $F_m = 50\ \text{N}$ (la mitad del valor máximo, como se espera en un triángulo).
:::

:::solved_exercise Ejercicio resuelto 3: dos fuerzas, el mismo impulso
Una fuerza de $200\ \text{N}$ actúa durante $0{,}05\ \text{s}$ sobre un cuerpo. ¿Durante cuánto tiempo tendría que actuar una fuerza de $20\ \text{N}$ para dar el mismo impulso?
---resolution---
Impulso de la primera fuerza: $I = 200\cdot 0{,}05 = 10\ \text{N}\cdot\text{s}$.

Para la segunda fuerza:

$$I = F\cdot\Delta t \quad\Rightarrow\quad \Delta t = \frac{I}{F} = \frac{10}{20} = 0{,}5\ \text{s}$$

**Respuesta:** $0{,}5\ \text{s}$: la fuerza es $10$ veces menor, y el tiempo debe ser $10$ veces mayor.
:::

:::text
## El impulso resultante

Si varias fuerzas actúan sobre un cuerpo, el **impulso resultante** es el impulso de la fuerza resultante: $\vec I_R = \vec F_R\cdot\Delta t$ (o la suma vectorial de los impulsos de cada fuerza). Este es el impulso que realmente altera el movimiento del cuerpo, como veremos en el teorema del impulso.

Cuidado con el carácter vectorial: dos fuerzas opuestas pueden tener impulsos que se **cancelan**. El impulso del peso durante $1\ \text{s}$ de caída de un cuerpo de $1\ \text{kg}$ es $10\ \text{N}\cdot\text{s}$ hacia abajo, y el impulso de la tensión de una cuerda que lo sostiene durante el mismo tiempo es $10\ \text{N}\cdot\text{s}$ hacia arriba, por lo que el impulso resultante es cero.
:::

:::real_world_application El tiempo de contacto en el deporte
Un golfista, un tenista y un boxeador "acompañan" el movimiento después del contacto con la pelota o con el adversario. Ese acompañamiento aumenta el tiempo $\Delta t$ de actuación de la fuerza y, para una misma fuerza, aumenta el impulso transmitido: la pelota sale más rápido. Al recibir una pelota hacemos lo contrario: retiramos la mano para **aumentar** el tiempo de contacto y reducir la fuerza que sentimos.
:::

:::curiosity Newton-segundo y kilogramo-metro por segundo
Un $\text{N}\cdot\text{s}$ y un $\text{kg}\cdot\text{m/s}$ son la misma unidad: como $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$, tenemos $1\ \text{N}\cdot\text{s} = 1\ \text{kg}\cdot\text{m/s}$. Esta igualdad no es casualidad. Anuncia el resultado central de esta unidad: el impulso es exactamente la **variación de la cantidad de movimiento**.
:::
