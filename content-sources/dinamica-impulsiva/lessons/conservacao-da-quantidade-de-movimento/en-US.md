---
title: Conservation of Momentum
---

:::text
## Isolated systems

By the impulse theorem, $\vec I_R = \Delta\vec Q$. If the impulse of the forces acting **from outside** on a system of bodies is zero, the momentum of the system **does not change**. We call **internal forces** those the bodies of the system exert on one another (always in action-reaction pairs, which cancel in the sum) and **external forces** those exerted by agents outside the system.

A system is **isolated** (or mechanically isolated) when:

- the net external force is zero, or
- the external forces exist but are **negligible** compared with the internal ones during the interval studied (which happens in explosions and collisions, since they are very fast).

For an isolated system:

$$\boxed{\vec Q_{before} = \vec Q_{after}}$$

This is the **principle of conservation of momentum**: one of the most general and fundamental laws of physics, valid from the atomic to the astronomical scale.
:::

:::text
## How to solve problems

1. Identify the **system** (all the bodies that interact) and confirm that it can be treated as isolated.
2. Choose a **positive sense** for the line of motion (in two dimensions, conserve each component separately).
3. Write $Q_{before}$ and $Q_{after}$ as the sum of the momenta of each body, **with sign**.
4. Equate and solve.

Two typical cases:

- **Explosions and separations** (a cannon shot, one skater pushing another, a rocket expelling fuel): the system starts from **rest** ($Q_{before} = 0$), and the parts leave in opposite senses with momenta of equal magnitude.
- **Collisions:** studied in the next lesson.
:::

:::solved_exercise Solved exercise 1: the recoil of a cannon
A $1000\ \text{kg}$ cannon, initially at rest, fires a $10\ \text{kg}$ projectile at $200\ \text{m/s}$. Calculate the cannon's recoil speed, neglecting horizontal external forces.
---resolution---
Before the shot, the system is at rest: $Q_{before} = 0$. Taking the projectile's sense as positive:

$$0 = m_p\,v_p + m_c\,v_c \quad\Rightarrow\quad 0 = 10\cdot 200 + 1000\cdot v_c \quad\Rightarrow\quad v_c = -2\ \text{m/s}$$

**Answer:** the cannon recoils at $2\ \text{m/s}$, in the sense opposite to the projectile.
:::

:::solved_exercise Solved exercise 2: two skaters push off
An adult of $60\ \text{kg}$ and a child of $20\ \text{kg}$ stand still on ice, facing each other. They push each other, and the child leaves at $3\ \text{m/s}$. What is the adult's speed, neglecting friction?
---resolution---
The system starts from rest, so $Q_{before} = 0$. Taking the child's sense as positive:

$$0 = m_c\,v_c + m_a\,v_a \quad\Rightarrow\quad 0 = 20\cdot 3 + 60\cdot v_a \quad\Rightarrow\quad v_a = -1\ \text{m/s}$$

**Answer:** the adult moves at $1\ \text{m/s}$ in the opposite sense. The ratio of the speeds is the inverse of the ratio of the masses: the child, with a third of the mass, has triple the speed.
:::

:::solved_exercise Solved exercise 3: the explosion of a projectile
A $2.0\ \text{kg}$ projectile moves horizontally at $10\ \text{m/s}$ and explodes into two $1.0\ \text{kg}$ fragments. One fragment continues in the same sense at $25\ \text{m/s}$. What is the speed of the other?
---resolution---
The explosion is fast and the internal forces are enormous: the system can be treated as isolated. Positive sense: that of the initial motion.

$$Q_{before} = 2.0\cdot 10 = 20\ \text{kg}\cdot\text{m/s}$$

$$Q_{after} = 1.0\cdot 25 + 1.0\cdot v = 25 + v$$

Equating:

$$20 = 25 + v \quad\Rightarrow\quad v = -5\ \text{m/s}$$

**Answer:** the other fragment moves at $5\ \text{m/s}$ in the sense opposite to the initial projectile. Note that kinetic energy **increased** (the explosion releases chemical energy), but momentum was conserved.
:::

:::simulator
Momentum before and after
In the simulator, the momentum of the system before and after is always equal, whatever the coefficient of restitution. Change the masses and the velocities and check: kinetic energy may be lost, but momentum is not.
:::

:::real_world_application Rockets in a vacuum
How does a rocket move in a vacuum, where there is no air to push on? It **expels gases** at high speed backward. The "rocket plus gases" system starts from rest with $Q = 0$. For the sum to remain zero, the rocket gains forward momentum equal and opposite to that of the gases. It is conservation of momentum, and it needs nothing to "push" against.
:::

:::curiosity Why momentum is always conserved
There is a deep reason behind conservation: according to a result of theoretical physics (Noether's theorem), conservation of momentum follows from the fact that the laws of physics are the same anywhere in space. If you repeat an experiment at another position, you get the same result. This symmetry of space implies conservation.
:::
