---
title: Collisions
---

:::text
## What a collision is

A **collision** is a very brief and very intense interaction between two or more bodies. During contact, the forces the bodies exchange are much greater than any external forces (weight, friction with the floor). So the system formed by the colliding bodies can be treated as **isolated**:

$$\boxed{\vec Q_{before} = \vec Q_{after}}$$

The total momentum **always** is conserved in a collision. Kinetic energy, on the other hand, may or may not be conserved, and that is what separates the types of collision. We will study **head-on** (one-dimensional) collisions, in which the bodies move along the same line.
:::

:::text
## The coefficient of restitution

In a head-on collision, the speed at which the bodies **approach** before the impact and the speed at which they **separate** afterwards define the **coefficient of restitution** $e$:

$$e = \frac{v_{separation}}{v_{approach}} = \frac{|v_2' - v_1'|}{|v_1 - v_2|}$$

where $v_1$ and $v_2$ are the velocities before and $v_1'$ and $v_2'$ the velocities after the impact. It ranges from $0$ to $1$ and measures how much the bodies "bounce back" after the collision.

| Type of collision | $e$ | Kinetic energy | What happens |
|---|---|---|---|
| **Perfectly elastic** | $e = 1$ | conserved | the bodies separate with the same relative speed with which they approached |
| **Partially elastic** | $0 < e < 1$ | decreases | part of the energy turns into heat, sound and deformation |
| **Perfectly inelastic** | $e = 0$ | the loss is maximum | the bodies stay **together** after the impact |

Everyday collisions (billiard balls, cars) are partially elastic. The perfectly elastic collision is an idealization, good for collisions between particles and for steel or billiard balls.
:::

:::solved_exercise Solved exercise 1: coupling carts
A $2.0\ \text{kg}$ cart at $3.0\ \text{m/s}$ collides with another, of $1.0\ \text{kg}$, at rest, and the two couple together (perfectly inelastic collision). Find the final speed of the pair and the kinetic energy dissipated.
---resolution---
Conservation of momentum, with the bodies together after the impact (same velocity $v'$):

$$2.0\cdot 3.0 + 1.0\cdot 0 = (2.0 + 1.0)\,v' \quad\Rightarrow\quad v' = \frac{6.0}{3.0} = 2.0\ \text{m/s}$$

Kinetic energy before and after:

$$KE_{before} = \frac{2.0\cdot 3.0^2}{2} = 9.0\ \text{J} \qquad KE_{after} = \frac{3.0\cdot 2.0^2}{2} = 6.0\ \text{J}$$

$$E_{dissipated} = 9.0 - 6.0 = 3.0\ \text{J}$$

**Answer:** $v' = 2.0\ \text{m/s}$ and $3.0\ \text{J}$ dissipated.
:::

:::solved_exercise Solved exercise 2: billiard balls
A $0.20\ \text{kg}$ billiard ball at $4.0\ \text{m/s}$ collides head-on with an identical one at rest, in a perfectly elastic collision. What are the velocities after the impact?
---resolution---
Conservation of momentum (equal masses, $m$):

$$m\cdot 4.0 + 0 = m\,v_1' + m\,v_2' \quad\Rightarrow\quad v_1' + v_2' = 4.0$$

Elastic collision ($e = 1$): the relative speed is kept.

$$v_2' - v_1' = 4.0 - 0 = 4.0$$

Adding the two equations: $2\,v_2' = 8.0$, so $v_2' = 4.0\ \text{m/s}$ and $v_1' = 0$.

**Answer:** the first ball stops, and the second leaves at $4.0\ \text{m/s}$: in a head-on elastic collision between equal masses, the bodies **exchange velocities**.
:::

:::simulator
Elastic and inelastic collisions
Vary the coefficient of restitution from 1 (elastic) to 0 (perfectly inelastic) and observe the final velocities, the dissipated energy and the conservation of momentum. Also try equal masses: with e equal to 1 they exchange velocities, as in the billiard ball exercise.
:::

:::solved_exercise Solved exercise 3: a partially elastic collision
A $2.0\ \text{kg}$ body at $3.0\ \text{m/s}$ collides head-on with a $1.0\ \text{kg}$ body at rest, with coefficient of restitution $e = 0.5$. Find the velocities after the impact and the energy dissipated.
---resolution---
Conservation of momentum:

$$2.0\cdot 3.0 = 2.0\,v_1' + 1.0\,v_2' \quad\Rightarrow\quad 2\,v_1' + v_2' = 6$$

Coefficient of restitution: $v_2' - v_1' = e\,(v_1 - v_2) = 0.5\cdot 3.0 = 1.5$.

Subtracting: from the second, $v_2' = v_1' + 1.5$. Substituting into the first:

$$2\,v_1' + v_1' + 1.5 = 6 \quad\Rightarrow\quad 3\,v_1' = 4.5 \quad\Rightarrow\quad v_1' = 1.5\ \text{m/s}, \qquad v_2' = 3.0\ \text{m/s}$$

Energy dissipated:

$$E_{before} = \frac{2.0\cdot 3.0^2}{2} = 9.0\ \text{J} \qquad E_{after} = \frac{2.0\cdot 1.5^2}{2} + \frac{1.0\cdot 3.0^2}{2} = 2.25 + 4.5 = 6.75\ \text{J}$$

$$E_{dissipated} = 9.0 - 6.75 = 2.25\ \text{J}$$

**Answer:** $v_1' = 1.5\ \text{m/s}$, $v_2' = 3.0\ \text{m/s}$ and $2.25\ \text{J}$ dissipated.
:::

:::solved_exercise Solved exercise 4: the coefficient of restitution of a ball
A ball is dropped from $1.0\ \text{m}$ and, after bouncing on the floor, rises to $0.64\ \text{m}$. What is the coefficient of restitution between the ball and the floor?
---resolution---
The floor is at rest and does not move ($v_2 = v_2' = 0$), so $e = v'/v$, the ratio between the speed just after and just before the impact.

In a free fall from height $h$, the speed at the bottom is $v = \sqrt{2\,g\,h}$. So:

$$e = \frac{v'}{v} = \frac{\sqrt{2\,g\,h'}}{\sqrt{2\,g\,h}} = \sqrt{\frac{h'}{h}} = \sqrt{\frac{0.64}{1.0}} = 0.8$$

**Answer:** $e = 0.8$. Practical tip: by measuring the rebound height and the drop height, it is easy to determine the coefficient of restitution.
:::

:::real_world_application Crash tests and Newton's cradle
Cars are designed so that the collision is as **inelastic** as possible: the body crumples, dissipating energy instead of returning it to the occupant as an elastic impact would. Newton's cradle, that toy of hanging steel balls, shows the other extreme: nearly elastic collisions, in which the impulse passes from ball to ball and the last one rises with the speed of the first.
:::

:::curiosity A projectile against a comet
In 2005, the Deep Impact probe launched a projectile of about $370\ \text{kg}$ at comet Tempel 1, at about $10.3\ \text{km/s}$, to study its interior. The comet's nucleus has a gigantic mass, billions of tons, and barely changed its speed: by conservation of momentum, the change was tiny. But the energy of the collision was enough to dig a crater and throw out material visible to telescopes.
:::
