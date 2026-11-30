---
title: Equilibrium of a Particle
---

:::text
## What equilibrium is

A particle is in **equilibrium** when the **resultant** of all the forces acting on it is zero:

$$\vec F_R = \vec 0$$

By Newton's 1st law, this means the particle does not change its velocity. There are two cases:

- **static equilibrium**: the particle is at **rest** ($v = 0$);
- **dynamic equilibrium**: the particle moves in **uniform rectilinear motion** (constant, nonzero velocity).

In Statics, the focus is static equilibrium. The vector condition $\vec F_R = \vec 0$ translates, in components, into two scalar equations:

$$\sum F_x = 0 \qquad\qquad \sum F_y = 0$$

In other words: the forces to the right balance the forces to the left, and the upward forces balance the downward forces.
:::

:::text
## The forces that usually appear

- **Weight** ($\vec P$): the pull of the Earth, vertically downward, $P = m\,g$. In this course, we use $g = 10\ \text{m/s}^2$.
- **Normal** ($\vec N$): contact force from a surface, always **perpendicular** to it.
- **Tension** ($\vec T$): force exerted by a taut string, rope or cable. In an ideal string (negligible mass and inextensible), the tension has the same value along the whole length of the string, and the string only **pulls**, never pushes.
- **Elastic force** ($\vec F_{el}$): force of a spring, $F_{el} = k\,x$.
- **Friction** ($\vec F_{fr}$): contact force parallel to the surface, which opposes sliding.

## Guide for solving equilibrium problems

1. Isolate the particle (the knot, the body) and draw **all** the forces acting on it: the so-called **free-body diagram**.
2. Choose the $x$ and $y$ axes and resolve the inclined forces.
3. Write $\sum F_x = 0$ and $\sum F_y = 0$.
4. Solve the system for the unknowns.
:::

:::solved_exercise Solved exercise 1: a body hanging from a string
A $5\ \text{kg}$ body is at rest, hanging from a vertical string. Taking $g = 10\ \text{m/s}^2$, what is the tension in the string?
---resolution---
The body is in equilibrium, and the only forces are the weight (downward) and the tension (upward):

$$T - P = 0 \quad\Rightarrow\quad T = P = m\,g = 5\cdot 10 = 50\ \text{N}$$

**Answer:** $50\ \text{N}$.
:::

:::text
## A body on an inclined plane

On an inclined plane at angle $\theta$, it is convenient to choose one axis **parallel** to the plane and another **perpendicular** to it. The weight is then resolved into:

$$P_x = P\sin\theta \quad\text{(parallel to the plane)} \qquad\qquad P_y = P\cos\theta \quad\text{(perpendicular to the plane)}$$

The normal balances $P_y$, that is, $N = P\cos\theta$. If the body is held at rest by a string parallel to the plane (without friction), the tension balances $P_x$:

$$T = P\sin\theta$$
:::

:::solved_exercise Solved exercise 2: frictionless inclined plane
A $10\ \text{kg}$ block is held at rest on a smooth $30^\circ$ inclined plane, attached by a string parallel to the plane. Determine the tension in the string and the normal. Given: $g = 10\ \text{m/s}^2$, $\sin 30^\circ = 0.5$ and $\cos 30^\circ \approx 0.87$.
---resolution---
The weight is $P = 10\cdot 10 = 100\ \text{N}$.

Axis parallel to the plane:

$$T = P\sin 30^\circ = 100\cdot 0.5 = 50\ \text{N}$$

Axis perpendicular to the plane:

$$N = P\cos 30^\circ \approx 100\cdot 0.87 = 87\ \text{N}$$

**Answer:** $T = 50\ \text{N}$ and $N \approx 87\ \text{N}$.
:::

:::text
## Inclined strings and the knot

The classic case is a body hanging from **two strings** that form angles with the horizontal. For each inclined string, the tension is resolved:

$$T_x = T\cos\theta \qquad\qquad T_y = T\sin\theta$$

The vertical components of the tensions support the weight, and the horizontal components balance each other. An important detail: the **smaller** the angle of the string with the horizontal, the **greater** the tension needed to support the same weight, because each string contributes less to the vertical support.
:::

:::solved_exercise Solved exercise 3: a chandelier hanging from two strings
A $20\ \text{kg}$ chandelier is supported by two identical strings, each forming $30^\circ$ with the horizontal. Determine the tension in each string. Given: $g = 10\ \text{m/s}^2$.
---resolution---
The weight of the chandelier is $P = 20\cdot 10 = 200\ \text{N}$. By symmetry, the tensions are equal ($T$), and the horizontal components cancel.

In the vertical direction, the two vertical components support the weight:

$$2\,T\sin 30^\circ = P \quad\Rightarrow\quad 2\,T\cdot 0.5 = 200 \quad\Rightarrow\quad T = 200\ \text{N}$$

Each string carries a tension equal to the total weight of the chandelier, even though each one only supports half of it vertically: the small angle "wastes" force in the horizontal direction.

**Answer:** $200\ \text{N}$ in each string.
:::

:::solved_exercise Solved exercise 4: the knot with three strings
A $6\ \text{kg}$ body hangs from a knot, where a string attached to the ceiling, which forms $37^\circ$ with the horizontal, and a horizontal string attached to the wall are joined. Calculate the tension in each string. Given: $g = 10\ \text{m/s}^2$, $\sin 37^\circ = 0.6$ and $\cos 37^\circ = 0.8$.
---resolution---
The weight is $P = 6\cdot 10 = 60\ \text{N}$. Let $T_1$ be the tension in the inclined string and $T_2$ that of the horizontal string. The string that supports the body has tension $P$, which pulls the knot downward.

Vertical (only $T_1$ has an upward vertical component):

$$T_1\sin 37^\circ = P \quad\Rightarrow\quad T_1\cdot 0.6 = 60 \quad\Rightarrow\quad T_1 = 100\ \text{N}$$

Horizontal (the horizontal component of $T_1$ is balanced by $T_2$):

$$T_2 = T_1\cos 37^\circ = 100\cdot 0.8 = 80\ \text{N}$$

**Answer:** $T_1 = 100\ \text{N}$ and $T_2 = 80\ \text{N}$.
:::

:::simulator
The equilibrium of a knot
Three forces act on a knot. Adjust the intensities and angles until the resultant vanishes and the point is in equilibrium. Compare with Exercise 4: the vertical and horizontal components must balance separately.
:::

:::curiosity Why a clothesline never gets completely straight
If you stretch a string with a piece of clothing hanging in the middle, it always forms a small "V". This is not a lack of strength: it is physics. For the string to support the weight, the vertical component of the tension must equal half the weight, that is, $T\sin\theta = P/2$. When the string becomes almost horizontal ($\theta \to 0$), $\sin\theta \to 0$ and the required tension grows without limit. That is why no string, however strong, can stay perfectly horizontal while supporting a weight.
:::

:::real_world_application Traffic lights and suspended lamps
A traffic light hanging in the middle of a cable between two poles is a particle equilibrium problem. The engineer calculates the tension in the cable from the weight of the light and the angle the cable makes with the horizontal, and chooses a cable strong enough to withstand it with room to spare. The more taut the cable, the greater the tension, which explains why support cables use a calculated sag (curvature).
:::
