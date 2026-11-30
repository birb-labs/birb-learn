---
title: Pascal's Principle
---

:::text
## Pressure is transmitted in full

In a liquid in equilibrium, the pressure at each point is $p = p_0 + \mu\,g\,h$. And what if we increase the pressure $p_0$ on the surface, by pushing it with a piston, for example? The French physicist and mathematician **Blaise Pascal** (1623 to 1662) established the result:

> An increase in pressure exerted at a point of a liquid in equilibrium is **transmitted undiminished** to all points of the liquid and to the walls of the container.

This holds for **incompressible** fluids in equilibrium. If we apply an extra pressure $\Delta p$ at one point, the pressure at **all** the other points increases by exactly $\Delta p$. It is the basis of all hydraulic machines.
:::

:::text
## The hydraulic press

Consider two cylinders connected by a tube, filled with liquid, each closed by a piston: one of small area $A_1$ and another of large area $A_2$. A force $F_1$ on the smaller piston creates a pressure in the liquid:

$$p = \frac{F_1}{A_1}$$

By Pascal's principle, this same pressure acts on the larger piston, which receives a force $F_2$ such that $p = F_2/A_2$. Equating the two pressures:

$$\boxed{\frac{F_1}{A_1} = \frac{F_2}{A_2}} \quad\Rightarrow\quad F_2 = F_1\cdot\frac{A_2}{A_1}$$

The force is **multiplied** by the ratio of the areas: with a large piston $50$ times larger, the force is $50$ times larger.

**It is not free.** The liquid is incompressible: the volume that the smaller piston displaces is the same that the larger one receives. If $d_1$ and $d_2$ are the displacements:

$$A_1\,d_1 = A_2\,d_2 \quad\Rightarrow\quad d_2 = d_1\cdot\frac{A_1}{A_2}$$

The larger piston rises **less** in the same proportion that the force increased. In an ideal press, the **work** done at the two pistons is the same: $F_1\,d_1 = F_2\,d_2$, just as in levers.
:::

:::solved_exercise Solved exercise 1: a press with ratio 50
In a hydraulic press, the smaller piston has area $100\ \text{cm}^2$ and the larger one has $5000\ \text{cm}^2$. What force must be applied to the smaller piston to balance a force of $2500\ \text{N}$ on the larger one? And what pressure is established in the liquid?
---resolution---
The ratio of the areas is $A_2/A_1 = 5000/100 = 50$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = \frac{2500}{50} = 50\ \text{N}$$

Pressure in the liquid (with the area of the smaller piston in $\text{m}^2$, $100\ \text{cm}^2 = 0.01\ \text{m}^2$):

$$p = \frac{F_1}{A_1} = \frac{50}{0.01} = 5000\ \text{Pa}$$

**Answer:** $50\ \text{N}$; the additional pressure in the liquid is $5000\ \text{Pa}$.
:::

:::solved_exercise Solved exercise 2: the car lift
A hydraulic garage lift raises a $1200\ \text{kg}$ car resting on a piston of area $0.40\ \text{m}^2$. The smaller piston, where the force is applied, has an area of $0.020\ \text{m}^2$. What force is needed to hold up the car? Use $g = 10\ \text{m/s}^2$.
---resolution---
The weight of the car is $P = 1200\cdot 10 = 12\,000\ \text{N}$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = 12\,000\cdot\frac{0.020}{0.40} = 12\,000\cdot 0.05 = 600\ \text{N}$$

**Answer:** $600\ \text{N}$: the equivalent of the weight of a $60\ \text{kg}$ person holds up a $1200\ \text{kg}$ car.
:::

:::simulator
The hydraulic press
Change the force on the smaller piston and the areas of the two pistons. The pressure in the fluid is the same, and the force on the larger piston is multiplied by the ratio of the areas. Also see how far the larger piston moves for each centimeter of the smaller one: the gain in force is paid for with displacement.
:::

:::solved_exercise Solved exercise 3: how far the smaller piston must go down
In the lift of the previous exercise, the car must rise $0.10\ \text{m}$. How far must the smaller piston go down? Check the conservation of work.
---resolution---
The displaced volume is conserved: $A_1\,d_1 = A_2\,d_2$.

$$d_1 = d_2\cdot\frac{A_2}{A_1} = 0.10\cdot\frac{0.40}{0.020} = 0.10\cdot 20 = 2.0\ \text{m}$$

Work on the smaller piston: $F_1\,d_1 = 600\cdot 2.0 = 1200\ \text{J}$.

Work on the larger piston: $F_2\,d_2 = 12\,000\cdot 0.10 = 1200\ \text{J}$.

The works are equal, as they must be in an ideal press.

**Answer:** $2.0\ \text{m}$.
:::

:::solved_exercise Solved exercise 4: the hydraulic brake
In a car's brake system, the pedal applies a force of $100\ \text{N}$ to a piston of $2\ \text{cm}^2$. The piston acting on the brake pad has $8\ \text{cm}^2$. What force acts on the pad?
---resolution---
The ratio of the areas is $8/2 = 4$. By Pascal's principle:

$$F_2 = F_1\cdot\frac{A_2}{A_1} = 100\cdot 4 = 400\ \text{N}$$

Real cars also use a brake booster and a lever on the pedal, which multiply the force even more.

**Answer:** $400\ \text{N}$.
:::

:::real_world_application Brakes, jacks and dentist chairs
Pascal's principle is in all hydraulic systems: car brakes, hydraulic jacks, car lifts, excavators, industrial presses, dentist chairs and even bus doors. They use the liquid to **transmit** and **multiply** force, connecting the hand or foot of the operator to a mechanism that requires much more force. Oil is used instead of water because it does not freeze, does not rust the parts and lubricates the system.
:::

:::curiosity Pascal's barrel
It is said that Pascal demonstrated the power of hydrostatic pressure by filling a barrel with water and fitting a very thin and very tall tube on top. By pouring just a little water into the tube, the pressure in the barrel increased so much that it burst. The extra volume was small, but, by Stevin's law, it is the height of the water column that determines the pressure, and a tall column creates an enormous pressure.
:::
