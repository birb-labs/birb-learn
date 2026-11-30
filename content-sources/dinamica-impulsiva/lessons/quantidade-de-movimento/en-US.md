---
title: Momentum
---

:::text
## The "size" of a motion

Why is it much harder to stop a truck than a bicycle at the same speed? And why does a bullet, even with a small mass, cause serious damage? In both cases what matters is a combination of **mass** and **velocity**. This quantity is the **momentum** (or **linear momentum**) of a body:

$$\vec Q = m\,\vec v$$

- It is a **vector** quantity, with the same direction and sense as the velocity.
- The SI unit is the $\text{kg}\cdot\text{m/s}$.
- A body at rest has $Q = 0$.
- Depending on the reference frame, the velocity changes, and so does the momentum.

The momentum of a **system** of bodies is the **vector sum** of the momenta of each one:

$$\vec Q_{sys} = \vec Q_1 + \vec Q_2 + \dots = m_1\vec v_1 + m_2\vec v_2 + \dots$$

In a one-dimensional problem, we use signs: positive for a chosen sense and negative for the opposite.
:::

:::solved_exercise Solved exercise 1: the momentum of a car
A $1200\ \text{kg}$ car travels at $72\ \text{km/h}$. What is the magnitude of its momentum?
---resolution---
Converting the speed: $72\ \text{km/h} = \dfrac{72}{3.6} = 20\ \text{m/s}$.

$$Q = m\,v = 1200\cdot 20 = 24\,000\ \text{kg}\cdot\text{m/s}$$

**Answer:** $2.4\cdot 10^4\ \text{kg}\cdot\text{m/s}$.
:::

:::solved_exercise Solved exercise 2: system with opposite senses
Two skaters move in a straight line on ice, in opposite senses: one of $2\ \text{kg}$ at $3\ \text{m/s}$ to the right and another of $4\ \text{kg}$ at $1.5\ \text{m/s}$ to the left. What is the momentum of the system?
---resolution---
Taking right as positive:

$$Q_{sys} = m_1v_1 + m_2v_2 = 2\cdot 3 + 4\cdot(-1.5) = 6 - 6 = 0$$

**Answer:** $0$. Even with both bodies moving, the momenta cancel.
:::

:::text
## Momentum and kinetic energy

Momentum and kinetic energy describe motion in different ways:

| Quantity | Formula | Type | Can it be negative? |
|---|---|---|---|
| Momentum | $Q = m\,v$ | vector | yes (depends on the sense) |
| Kinetic energy | $KE = \dfrac{m\,v^2}{2}$ | scalar | no |

They are related by:

$$KE = \frac{Q^2}{2m}$$

This shows that, for the same momentum, the body of smaller mass has the larger kinetic energy. It is also the reason why momentum is conserved in collisions in which kinetic energy is **not** conserved.
:::

:::solved_exercise Solved exercise 3: from momentum to energy
A $5\ \text{kg}$ body has a momentum of magnitude $10\ \text{kg}\cdot\text{m/s}$. Calculate its speed and its kinetic energy.
---resolution---
$$v = \frac{Q}{m} = \frac{10}{5} = 2\ \text{m/s}$$

$$KE = \frac{Q^2}{2m} = \frac{10^2}{2\cdot 5} = \frac{100}{10} = 10\ \text{J}$$

Check: $\dfrac{m\,v^2}{2} = \dfrac{5\cdot 2^2}{2} = 10\ \text{J}$.

**Answer:** $v = 2\ \text{m/s}$ and $KE = 10\ \text{J}$.
:::

:::text
## Newton's second law in its original form

Newton stated his second law in terms of momentum: the net force is the **rate of change** of momentum.

$$\vec F_R = \frac{\Delta\vec Q}{\Delta t}$$

For a constant mass, $\Delta\vec Q = m\,\Delta\vec v$, and the expression falls back to the familiar form $\vec F_R = m\,\vec a$. The form with $\Delta\vec Q$ is more general: it also holds when the mass varies (as in a rocket) and connects directly to impulse, which we will see next.
:::

:::real_world_application Why a bullet is dangerous
A $10\ \text{g}$ bullet at $400\ \text{m/s}$ has $Q = 4\ \text{kg}\cdot\text{m/s}$, but a $0.43\ \text{kg}$ soccer ball at $20\ \text{m/s}$ has $Q = 8.6\ \text{kg}\cdot\text{m/s}$, which is larger. Yet the bullet is far more dangerous. The reason lies in energy and area: the bullet has $KE = 800\ \text{J}$ concentrated in a tiny area, while the ball has $86\ \text{J}$ spread over a large area. Momentum tells how much of a "push" the body delivers, and kinetic energy and area tell how much damage it does.
:::

:::curiosity Momentum and light
Even light, which has no mass, carries momentum. That is why a very intense beam of light exerts a small **radiation pressure**. This idea is the basis of solar sails: spacecraft with huge reflective sails that are slowly pushed by sunlight, with no fuel.
:::
