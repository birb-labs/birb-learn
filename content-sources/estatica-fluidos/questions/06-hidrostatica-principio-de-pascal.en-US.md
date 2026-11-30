:::question hid-29
Pascal's principle states that, in a liquid in equilibrium:
---options---
- the pressure decreases with height.
- the increase in pressure at a point is transmitted undiminished to all points of the liquid.
- every immersed body experiences a buoyant force equal to its weight.
- atmospheric pressure is zero inside the liquid.
---hints---
- Think about how a hydraulic jack works: what is transmitted through the inside of the liquid?
- Think about what happens to an extra pressure applied at one point of the liquid.
- One of the other options describes Archimedes' principle, and another, Stevin's law.
---resolution---
**Pascal's principle:** the increase in pressure exerted at a point of a liquid in equilibrium is transmitted undiminished to all points of the liquid and to the walls of the container. It is the basis of hydraulic presses and brakes.

**Answer:** the increase in pressure at a point is transmitted undiminished to all points of the liquid.
:::

:::question hid-30
In a hydraulic press, a force of $10\ \text{N}$ acts on the smaller piston, of area $20\ \text{cm}^2$. The larger piston has an area of $200\ \text{cm}^2$. What force, in newtons, acts on the larger piston?
---hints---
- The pressure is the same on both pistons, by Pascal's principle.
- $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$. The areas can stay in $\text{cm}^2$, since only the ratio matters.
- The ratio between the areas is $200/20$. Multiply the force by that ratio.
---resolution---
$$F_2 = F_1\cdot\frac{A_2}{A_1} = 10\cdot\frac{200}{20} = 100\ \text{N}$$

**Answer:** $100\ \text{N}$.
:::

:::question hid-31
A hydraulic lift supports a $1000\ \text{kg}$ car on a piston of $0.50\ \text{m}^2$. The smaller piston has $0.010\ \text{m}^2$. What force, in newtons, must be applied to the smaller piston to hold up the car? Use $g = 10\ \text{m/s}^2$.
---hints---
- First calculate the force on the larger piston: the weight of the car.
- $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$. Solve for $F_1$.
- $F_2 = 10\,000\ \text{N}$. Multiply by $A_1/A_2 = 0.010/0.50$.
---resolution---
The weight of the car is $F_2 = 1000\cdot 10 = 10\,000\ \text{N}$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = 10\,000\cdot\frac{0.010}{0.50} = 200\ \text{N}$$

**Answer:** $200\ \text{N}$.
:::

:::question hid-32
In a hydraulic press, the area of the larger piston is $25$ times that of the smaller piston. For the larger piston to rise $5\ \text{cm}$, how far, in centimeters, must the smaller piston go down?
---hints---
- The liquid is incompressible: the volume that leaves one side enters the other.
- $A_1\,d_1 = A_2\,d_2$.
- $d_1 = d_2\cdot A_2/A_1 = 5\cdot 25$.
---resolution---
The displaced volume is the same at both pistons: $A_1\,d_1 = A_2\,d_2$.

$$d_1 = d_2\cdot\frac{A_2}{A_1} = 5\cdot 25 = 125\ \text{cm}$$

The gain in force is paid for with displacement.

**Answer:** $125\ \text{cm}$.
:::

:::question hid-33
In a car's brake system, the pedal applies $80\ \text{N}$ to a piston of $2\ \text{cm}^2$. The piston acting on the pad has $10\ \text{cm}^2$. What is the force, in newtons, on the pad?
---hints---
- It is a direct application of Pascal's principle.
- $F_2 = F_1\cdot A_2/A_1$.
- The ratio of the areas is $10/2 = 5$.
---resolution---
$$F_2 = F_1\cdot\frac{A_2}{A_1} = 80\cdot\frac{10}{2} = 400\ \text{N}$$

**Answer:** $400\ \text{N}$.
:::

:::question hid-34
True or false: in an ideal hydraulic press, the work done by the force on the smaller piston equals the work done on the larger piston.
---hints---
- Compare the force multiplied by the displacement at both pistons.
- The force is greater on the larger piston, but the displacement is smaller.
- By conservation of volume, $F_1\,d_1 = F_2\,d_2$.
---resolution---
At the larger piston the force is multiplied by the ratio of the areas, and the displacement is divided by the same ratio. The product $F\,d$ is preserved: $F_1\,d_1 = F_2\,d_2$. The press multiplies force, but not work.

**Answer:** true.
:::
