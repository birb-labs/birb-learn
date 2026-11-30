---
title: Centro de Masa y Estabilidad
---

:::text
## Dónde está el "punto de equilibrio" de un cuerpo

En un cuerpo extenso, el peso es la suma de los pesos de todas sus partes. A efectos de equilibrio, podemos sustituirlo por **una única fuerza** $\vec P$ aplicada en un punto especial: el **centro de gravedad** (CG). En campos gravitatorios uniformes, como en la superficie de la Tierra para cuerpos de tamaño común, el centro de gravedad coincide con el **centro de masa** (CM), el punto donde podemos imaginar toda la masa concentrada.

Algunos hechos útiles:

- en un cuerpo **homogéneo** y **simétrico**, el centro de masa queda en el centro geométrico (el punto medio de una barra, el centro de un disco o de una esfera);
- el centro de masa **puede estar fuera del cuerpo** (en un anillo o en una herradura, por ejemplo);
- al apoyar un cuerpo en un único punto, solo queda en equilibrio si ese punto está en la misma vertical del centro de gravedad.
:::

:::text
## Calculando el centro de masa

Para un conjunto de partículas de masas $m_1, m_2, m_3, \dots$ ubicadas en las posiciones $x_1, x_2, x_3, \dots$ sobre una recta, el centro de masa está en:

$$x_{CM} = \frac{m_1x_1 + m_2x_2 + m_3x_3 + \dots}{m_1 + m_2 + m_3 + \dots}$$

Es un **promedio ponderado** de las posiciones, con las masas como pesos. El resultado siempre cae entre las posiciones extremas y queda más cerca de la partícula de mayor masa. Para posiciones en un plano, aplicamos la misma fórmula por separado para $x$ y para $y$.
:::

:::solved_exercise Ejercicio resuelto 1: dos masas
Una masa de $2\ \text{kg}$ está en la posición $x = 0$ y otra, de $6\ \text{kg}$, en $x = 4\ \text{m}$. ¿Dónde queda el centro de masa del conjunto?
---resolution---
$$x_{CM} = \frac{2\cdot 0 + 6\cdot 4}{2 + 6} = \frac{24}{8} = 3\ \text{m}$$

El centro de masa queda a $3\ \text{m}$ del origen, más cerca de la masa mayor, como era de esperar.

**Respuesta:** $3\ \text{m}$.
:::

:::solved_exercise Ejercicio resuelto 2: tres partículas
Tres partículas de $1\ \text{kg}$, $2\ \text{kg}$ y $3\ \text{kg}$ están en $x = 0$, $x = 3\ \text{m}$ y $x = 6\ \text{m}$, respectivamente. Determina la posición del centro de masa.
---resolution---
$$x_{CM} = \frac{1\cdot 0 + 2\cdot 3 + 3\cdot 6}{1 + 2 + 3} = \frac{0 + 6 + 18}{6} = 4\ \text{m}$$

**Respuesta:** $4\ \text{m}$.
:::

:::text
## Tipos de equilibrio

Un cuerpo en equilibrio puede reaccionar de tres maneras diferentes a un pequeño desplazamiento:

- **Equilibrio estable:** al ser alejado, el cuerpo **vuelve** a la posición inicial. El centro de gravedad **sube** cuando el cuerpo se desplaza. Ejemplo: una bolita en el fondo de un cuenco.
- **Equilibrio inestable:** al ser alejado, el cuerpo **se aleja todavía más**. El centro de gravedad **baja** cuando el cuerpo se desplaza. Ejemplo: una bolita en la cima de una colina.
- **Equilibrio indiferente:** al ser alejado, el cuerpo **permanece** en la nueva posición. El centro de gravedad mantiene la misma altura. Ejemplo: una bolita sobre una mesa plana o una rueda girando en torno a su eje.

Para un cuerpo **suspendido**, el equilibrio es estable si el punto de suspensión está **por encima** del centro de gravedad, inestable si está por debajo e indiferente si coincide con él.
:::

:::text
## Cuerpos apoyados y vuelco

Para un cuerpo apoyado sobre una superficie, la estabilidad depende de la **base de apoyo**: la región delimitada por los puntos de contacto. La regla es:

> El cuerpo está en equilibrio mientras la **vertical que pasa por el centro de gravedad** caiga **dentro** de la base de apoyo. Cuando esa vertical sale de la base, el cuerpo **vuelca**.

De ahí dos reglas prácticas para ganar estabilidad: **aumentar la base de apoyo** y **bajar el centro de gravedad**. Por eso los autos deportivos son bajos y anchos, y por eso una persona abre las piernas al cargar un peso.
:::

:::solved_exercise Ejercicio resuelto 3: cuándo vuelca la caja
Una caja homogénea de base $0{,}40\ \text{m}$ de ancho y $1{,}00\ \text{m}$ de alto está sobre un plano inclinado rugoso, que impide el deslizamiento. ¿Cuál es la inclinación máxima del plano para que la caja no vuelque?
---resolution---
El centro de gravedad de la caja está en su centro: a $0{,}50\ \text{m}$ de altura y a $0{,}20\ \text{m}$ de cada borde lateral de la base. La caja está a punto de volcar cuando la vertical por el CG pasa exactamente por la arista inferior de apoyo. En ese momento, el ángulo $\theta$ del plano con la horizontal satisface:

$$\tan\theta = \frac{\text{mitad del ancho}}{\text{altura del CG}} = \frac{0{,}20}{0{,}50} = 0{,}4$$

$$\theta = \arctan(0{,}4) \approx 22^\circ$$

**Respuesta:** la caja vuelca para inclinaciones mayores que aproximadamente $22^\circ$. Una caja más baja o más ancha soportaría inclinaciones mayores.
:::

:::real_world_application Autos, camiones y equilibristas
Un camión cargado con la carga muy alta tiene el centro de gravedad elevado, y por eso puede volcar en curvas o en pistas inclinadas que un camión con carga baja soportaría. El equilibrista que cruza una cuerda floja sostiene una larga vara por el mismo motivo: los extremos pesados de la vara bajan el centro de gravedad del conjunto y lo hacen más estable, además de aumentar la inercia de rotación, lo que da más tiempo para corregir el equilibrio.
:::

:::curiosity La Torre de Pisa sigue en pie
La Torre de Pisa, en Italia, está inclinada desde su construcción, debido al suelo blando que cedió de un lado. Aun inclinada cerca de $4^\circ$, **no vuelca** porque la vertical que pasa por el centro de gravedad de la torre todavía cae dentro de su base. Los ingenieros redujeron la inclinación a fines del siglo XX y comienzos del XXI justamente para mantener esa condición con holgura.
:::
