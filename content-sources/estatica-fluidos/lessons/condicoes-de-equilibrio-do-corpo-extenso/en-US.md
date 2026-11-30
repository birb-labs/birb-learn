---
title: Equilibrium Conditions of an Extended Body
---

:::text
## Two conditions, not one

For a particle, equilibrium only requires that the resultant of the forces be zero. An **extended body** can have a zero resultant and still rotate: think of a bar acted on by two equal and opposite forces applied at different points (a couple). For this reason, the equilibrium of an extended body requires **two simultaneous conditions**:

**1st condition (translational equilibrium):** the resultant of the forces is zero.

$$\sum \vec F = \vec 0 \qquad\Longleftrightarrow\qquad \sum F_x = 0 \quad\text{and}\quad \sum F_y = 0$$

**2nd condition (rotational equilibrium):** the sum of the torques about **any** point is zero.

$$\sum M = 0$$

If both conditions hold, the body is at rest (static equilibrium) or merely in uniform translation, without rotating or rotating with constant angular velocity.
:::

:::text
## How to choose the pivot

The second condition holds for **any** point chosen as the pivot, and this freedom is a powerful tool. The trick is to choose the pivot at a point through which **unknown forces** pass: the torque of those forces about that point is zero (zero arm), and they disappear from the equation.

## Solution guide

1. Draw the diagram with **all** the forces: weights (applied at the center of gravity), normals, tensions, reactions of joints.
2. Choose a strategic pivot (for example, the support point of an unknown).
3. Write $\sum M = 0$ and solve for one unknown.
4. Write $\sum F_x = 0$ and $\sum F_y = 0$ to find the others.
:::

:::solved_exercise Solved exercise 1: the seesaw
On a seesaw of negligible mass, a $30\ \text{kg}$ child sits $2.0\ \text{m}$ from the support. At what distance from the support, on the other side, must a $40\ \text{kg}$ child sit for the seesaw to be in equilibrium? What is the force exerted by the support? Given: $g = 10\ \text{m/s}^2$.
---resolution---
The weights are $P_1 = 300\ \text{N}$ and $P_2 = 400\ \text{N}$. Taking the support as the pivot, the normal from the support produces no torque. Rotational equilibrium:

$$P_1\cdot 2.0 = P_2\cdot x \quad\Rightarrow\quad 300\cdot 2.0 = 400\cdot x \quad\Rightarrow\quad x = 1.5\ \text{m}$$

Translational equilibrium: the support carries both weights:

$$N = P_1 + P_2 = 300 + 400 = 700\ \text{N}$$

**Answer:** $1.5\ \text{m}$ from the support; the support exerts $700\ \text{N}$.
:::

:::solved_exercise Solved exercise 2: beam supported at the ends
A horizontal homogeneous beam of $6\ \text{m}$ and weight $300\ \text{N}$ is supported at its two ends, $A$ and $B$. A load of $150\ \text{N}$ is placed $2\ \text{m}$ from end $A$. Determine the reaction forces at the supports.
---resolution---
The weight of the beam acts at its center, $3\ \text{m}$ from $A$. Taking $A$ as the pivot (the reaction $N_A$ vanishes from the torque equation) and counterclockwise as positive, the reaction $N_B$ (upward, at $6\ \text{m}$) is the only force that turns the beam in that sense:

$$N_B\cdot 6 - 300\cdot 3 - 150\cdot 2 = 0 \quad\Rightarrow\quad 6\,N_B = 900 + 300 = 1200 \quad\Rightarrow\quad N_B = 200\ \text{N}$$

Translational equilibrium in the vertical direction:

$$N_A + N_B = 300 + 150 \quad\Rightarrow\quad N_A = 450 - 200 = 250\ \text{N}$$

**Answer:** $N_A = 250\ \text{N}$ and $N_B = 200\ \text{N}$. The support closer to the load carries more weight, as expected.
:::

:::simulator
Rotational equilibrium on a bar
Adjust the applied force and the load until the resultant torque is zero, which is the second equilibrium condition. Notice that more than one combination of values leads to equilibrium: what matters is that the torques compensate each other.
:::

:::solved_exercise Solved exercise 3: bar hinged to the wall
A horizontal homogeneous bar, $2\ \text{m}$ long and weighing $100\ \text{N}$, is attached to the wall by a joint (hinge) at one end. At the other end, a cable attached to the wall, above the joint, forms $30^\circ$ with the bar and keeps it horizontal. Determine the tension in the cable and the components of the reaction of the joint. Given: $\sin 30^\circ = 0.5$ and $\cos 30^\circ \approx 0.87$.
---resolution---
We take the joint as the pivot: its reaction produces no torque. The weight acts at the center of the bar, $1\ \text{m}$ from the joint. Only the **vertical** component of the tension, $T\sin 30^\circ$, has torque (the horizontal component passes through the pivot):

$$T\sin 30^\circ\cdot 2 = 100\cdot 1 \quad\Rightarrow\quad T\cdot 0.5\cdot 2 = 100 \quad\Rightarrow\quad T = 100\ \text{N}$$

Horizontal equilibrium: the horizontal component of the tension, $T\cos 30^\circ \approx 87\ \text{N}$, which pulls the bar toward the wall, is balanced by the horizontal component of the reaction, which points away from the wall:

$$R_x = T\cos 30^\circ \approx 87\ \text{N}$$

Vertical equilibrium: the vertical component of the tension, $T\sin 30^\circ = 50\ \text{N}$, supports half of the weight, and the joint supports the rest:

$$R_y + 50 = 100 \quad\Rightarrow\quad R_y = 50\ \text{N}$$

**Answer:** $T = 100\ \text{N}$, $R_x \approx 87\ \text{N}$ and $R_y = 50\ \text{N}$.
:::

:::real_world_application Cranes, bridges and shelves
Every structural design applies the two equilibrium conditions. A crane uses a counterweight so that the torque of the lifted load is compensated, preventing tipping. In a bridge, each pillar is sized to withstand the reaction calculated exactly as in the beam of Exercise 2. And in a simple shelf held by two brackets, the inclined bracket works under tension to balance the torque of the weight of the objects resting on it.
:::

:::curiosity Any point will do, but some make it easier
A fact that is surprising at first: the condition $\sum M = 0$ holds for **any** pivot, even if the chosen point is outside the body. If the body is in equilibrium, the sum of the torques is zero about every point in space. In practice, we choose the pivot that eliminates the largest number of unknowns. Solving Exercise 3 with the pivot at the other end, for example, would give the same result, only with many more calculations.
:::
