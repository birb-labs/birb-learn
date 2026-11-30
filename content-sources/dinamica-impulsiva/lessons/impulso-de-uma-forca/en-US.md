---
title: Impulse of a Force
---

:::text
## Short-lived forces

When a player kicks a ball, the ball and the boot stay in contact for only a few hundredths of a second. In that very short interval the force is very intense and varies a lot, starting at zero, rising to a maximum and returning to zero. In a baseball bat, a tennis racket or a car crash the same happens: **large** forces acting for **very short** times.

To deal with this kind of situation, in which it is hard to measure the force instant by instant, physics uses a quantity that combines the **magnitude** of the force with the **time** during which it acts: the **impulse**.
:::

:::text
## Definition of impulse

For a **constant** force $\vec F$ acting during a time interval $\Delta t$, the impulse is:

$$\vec I = \vec F\cdot\Delta t$$

- Impulse is a **vector** quantity, with the same direction and sense as the force (since $\Delta t > 0$).
- In the SI, the unit is the **newton-second** ($\text{N}\cdot\text{s}$). We will see that it is equivalent to $\text{kg}\cdot\text{m/s}$, the unit of momentum.
- The magnitude of the impulse grows with the magnitude of the force **and** with the time it acts: a small force acting for a long time can have the same impulse as a large force acting for a short time.

**Variable force.** When the force varies with time, as in a collision, the impulse is measured by the **area under the graph** $F \times t$ between the initial and final instants:

$$I = \text{area under the } F \times t \text{ curve}$$

If it is convenient to work with a constant value, we define the **average force** $F_m$ as the one that, acting during the same $\Delta t$, would produce the same impulse: $I = F_m\,\Delta t$.
:::

:::solved_exercise Solved exercise 1: constant force
A constant force of $50\ \text{N}$ acts on a body for $0.20\ \text{s}$. What is the magnitude of the impulse?
---resolution---
$$I = F\cdot\Delta t = 50\cdot 0.20 = 10\ \text{N}\cdot\text{s}$$

**Answer:** $10\ \text{N}\cdot\text{s}$, with the direction and sense of the force.
:::

:::solved_exercise Solved exercise 2: variable force
In a collision, the force on a ball grows linearly from $0$ to $100\ \text{N}$ in $0.10\ \text{s}$ and then decreases linearly to $0$ in another $0.10\ \text{s}$. Find the impulse and the average force during the $0.20\ \text{s}$ of contact.
---resolution---
The $F \times t$ graph is a triangle with base $0.20\ \text{s}$ and height $100\ \text{N}$. The impulse is the area of the triangle:

$$I = \frac{1}{2}\cdot 0.20\cdot 100 = 10\ \text{N}\cdot\text{s}$$

The average force is the impulse divided by the time:

$$F_m = \frac{I}{\Delta t} = \frac{10}{0.20} = 50\ \text{N}$$

**Answer:** $I = 10\ \text{N}\cdot\text{s}$ and $F_m = 50\ \text{N}$ (half the maximum value, as expected for a triangle).
:::

:::solved_exercise Solved exercise 3: two forces, the same impulse
A force of $200\ \text{N}$ acts for $0.05\ \text{s}$ on a body. For how long would a force of $20\ \text{N}$ need to act to give the same impulse?
---resolution---
Impulse of the first force: $I = 200\cdot 0.05 = 10\ \text{N}\cdot\text{s}$.

For the second force:

$$I = F\cdot\Delta t \quad\Rightarrow\quad \Delta t = \frac{I}{F} = \frac{10}{20} = 0.5\ \text{s}$$

**Answer:** $0.5\ \text{s}$: the force is $10$ times smaller, and the time needs to be $10$ times longer.
:::

:::text
## The net impulse

If several forces act on a body, the **net impulse** is the impulse of the net force: $\vec I_R = \vec F_R\cdot\Delta t$ (or the vector sum of the impulses of each force). This is the impulse that actually changes the body's motion, as we will see in the impulse theorem.

Mind the vector nature: two opposite forces can have impulses that **cancel**. The impulse of the weight during $1\ \text{s}$ of fall of a $1\ \text{kg}$ body is $10\ \text{N}\cdot\text{s}$ downward, and the impulse of the tension of a string holding it during the same time is $10\ \text{N}\cdot\text{s}$ upward, so the net impulse is zero.
:::

:::real_world_application Contact time in sports
A golfer, a tennis player and a boxer "follow through" after contact with the ball or the opponent. That follow-through increases the time $\Delta t$ the force acts and, for the same force, increases the impulse delivered: the ball leaves faster. When receiving a ball, we do the opposite: we pull the hand back to **increase** the contact time, reducing the force we feel.
:::

:::curiosity Newton-second and kilogram-meter per second
One $\text{N}\cdot\text{s}$ and one $\text{kg}\cdot\text{m/s}$ are the same unit: since $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$, we have $1\ \text{N}\cdot\text{s} = 1\ \text{kg}\cdot\text{m/s}$. This equality is no coincidence. It announces the central result of this unit: impulse is exactly the **change in momentum**.
:::
