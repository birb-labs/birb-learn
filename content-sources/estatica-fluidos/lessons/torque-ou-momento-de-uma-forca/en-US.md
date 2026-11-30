---
title: Torque or Moment of a Force
---

:::text
## Why a door opens more easily at the handle

If you try to open a door by pushing it near the hinges, you need a lot of force. Pushing at the handle, far from the hinges, takes almost no effort. The force is the same in nature, but the **turning effect** on the body is different. This rotational effect is measured by **torque**, also called the **moment of a force**.

So far, we have treated bodies as particles: for them, it is enough for the resultant to be zero. An **extended body**, however, has dimensions that matter. It can have a zero resultant and still **rotate**, because the forces act at different points. To study rotation, we need a new quantity.
:::

:::text
## Definition of torque

The torque of a force $\vec F$ about a point $O$ (the **pivot**, or axis of rotation) is:

$$M = F\cdot d$$

where $d$ is the **moment arm** of the force: the shortest distance between the pivot and the **line of action** of the force, measured perpendicular to it.

If the force forms an angle $\theta$ with the line joining the pivot to the point of application and $r$ is that distance:

$$M = F\cdot r\cdot\sin\theta$$

Important cases:

- $\theta = 90^\circ$: the force is perpendicular to the bar, and the torque is maximum: $M = F\,r$;
- $\theta = 0^\circ$ or $180^\circ$: the line of action passes through the pivot, the arm is zero and the torque is **zero**.

The SI unit is the **newton-meter** ($\text{N}\cdot\text{m}$). Although it is dimensionally equal to the joule, torque is **not energy**: we use $\text{N}\cdot\text{m}$ precisely to avoid confusion.

**Sign of the torque.** By convention, torques that tend to rotate the body **counterclockwise** are positive, and those that are **clockwise** are negative. The resultant torque is the **algebraic sum** of the torques of each force.
:::

:::solved_exercise Solved exercise 1: lug wrench
To loosen a nut, a person applies a force of $100\ \text{N}$, perpendicular to the handle of a wrench, at $0.30\ \text{m}$ from the axis of the nut. (a) What is the torque applied? (b) What would the torque be if the same force formed $30^\circ$ with the handle?
---resolution---
**(a)** The force is perpendicular to the handle, so the arm is the length itself:

$$M = F\cdot d = 100\cdot 0.30 = 30\ \text{N}\cdot\text{m}$$

**(b)** With $\theta = 30^\circ$ between the force and the handle:

$$M = F\,r\sin\theta = 100\cdot 0.30\cdot 0.5 = 15\ \text{N}\cdot\text{m}$$

**Answer:** (a) $30\ \text{N}\cdot\text{m}$; (b) $15\ \text{N}\cdot\text{m}$. Tilting the force cut the torque in half.
:::

:::simulator
Torque of a force on a bar
The bar rotates about the central support. The applied force produces a counterclockwise torque, and the load on the other side, a clockwise torque. Vary the force, the arm and the angle, and watch how the torque of the force changes with the sine of the angle.
:::

:::solved_exercise Solved exercise 2: the power of the lever arm
To open a door, a torque of $18\ \text{N}\cdot\text{m}$ about the hinges is needed. What perpendicular force is needed if it is applied (a) at the handle, $0.90\ \text{m}$ from the hinges, and (b) at $0.10\ \text{m}$ from the hinges?
---resolution---
In both cases, $M = F\cdot d$, so $F = M/d$.

**(a)** $F = \dfrac{18}{0.90} = 20\ \text{N}$

**(b)** $F = \dfrac{18}{0.10} = 180\ \text{N}$

**Answer:** $20\ \text{N}$ at the handle and $180\ \text{N}$ near the hinges: nine times more, because the arm is nine times smaller.
:::

:::text
## Resultant torque and couple

When several forces act on a body, the resultant torque about a pivot is the algebraic sum:

$$M_R = M_1 + M_2 + M_3 + \dots$$

A special case is the **couple**: two forces of equal magnitude, same direction and **opposite senses**, applied at different points. The resultant of the forces is zero, but they produce torque. This is what we do when turning a car steering wheel with both hands or opening a faucet: the body rotates without being pushed to either side. For two forces of magnitude $F$ separated by a distance $d$, the torque of the couple is $M = F\,d$, and it is the same about any pivot.
:::

:::solved_exercise Solved exercise 3: torque of several forces
A bar is held by an axis at point $O$. A $20\ \text{N}$ force, perpendicular to the bar, acts at $0.5\ \text{m}$ from $O$ and tends to rotate it counterclockwise. Another force, of $10\ \text{N}$, also perpendicular to the bar, acts at $1.5\ \text{m}$ from $O$ in the clockwise sense. What is the resultant torque about $O$ and which way does the bar tend to rotate?
---resolution---
Taking counterclockwise as positive:

$$M_1 = +20\cdot 0.5 = +10\ \text{N}\cdot\text{m}$$

$$M_2 = -10\cdot 1.5 = -15\ \text{N}\cdot\text{m}$$

$$M_R = 10 - 15 = -5\ \text{N}\cdot\text{m}$$

The negative sign indicates the clockwise sense.

**Answer:** $5\ \text{N}\cdot\text{m}$ clockwise: the bar tends to rotate clockwise.
:::

:::real_world_application Long-handled tools
Lug wrenches, open-end wrenches and crowbars have long handles on purpose: the larger the arm, the smaller the force needed to produce the same torque. Mechanics sometimes slip a pipe over the handle of the wrench to loosen a stuck nut: by increasing the arm, the same effort produces a much larger torque. The same goes for bicycle pedals, cranks and door handles placed on the side opposite the hinges.
:::

:::curiosity Give me a place to stand
The phrase "give me a place to stand and I will move the world" is attributed to Archimedes of Syracuse. Exaggeration aside, it sums up the principle of torque: with a long enough arm, a small force produces an enormous torque. In practice, to move the Earth with a lever you would need an arm of astronomical length and a displacement that would take an eternity, but the idea behind the phrase is the one we use every day in scissors, faucets and hammers.
:::
