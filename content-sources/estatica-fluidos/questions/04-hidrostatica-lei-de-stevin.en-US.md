:::question hid-11
A lake is exposed to the atmosphere, with $p_0 = 1.0\cdot 10^5\ \text{Pa}$. What is the absolute pressure, in pascals, at a point $15\ \text{m}$ deep? Use $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---hints---
- Absolute pressure adds the pressure acting on the surface and the pressure of the liquid column.
- Stevin's law: $p = p_0 + \mu\,g\,h$.
- Calculate $\mu\,g\,h = 1000\cdot 10\cdot 15$ and add $p_0$.
---resolution---
$$p = p_0 + \mu\,g\,h = 1.0\cdot 10^5 + 1000\cdot 10\cdot 15 = 1.0\cdot 10^5 + 1.5\cdot 10^5 = 2.5\cdot 10^5\ \text{Pa}$$

**Answer:** $2.5\cdot 10^5\ \text{Pa}$.
:::

:::question hid-12
A diver descends from $5\ \text{m}$ to $25\ \text{m}$ depth in water ($\mu = 1000\ \text{kg/m}^3$). By how much does the pressure on them increase, in pascals? Use $g = 10\ \text{m/s}^2$.
---hints---
- You do not need the pressure at the surface: Stevin's law gives the pressure difference directly.
- $\Delta p = \mu\,g\,\Delta h$, with $\Delta h$ the difference in depth.
- $\Delta h = 25 - 5 = 20\ \text{m}$. Multiply by $\mu\,g = 10\,000$.
---resolution---
$$\Delta p = \mu\,g\,\Delta h = 1000\cdot 10\cdot (25 - 5) = 2.0\cdot 10^5\ \text{Pa}$$

**Answer:** $2.0\cdot 10^5\ \text{Pa}$.
:::

:::question hid-13
In a tank with oil of density $800\ \text{kg/m}^3$, a point $B$ is $3\ \text{m}$ below a point $A$. What is the pressure difference $p_B - p_A$, in pascals? Use $g = 10\ \text{m/s}^2$.
---hints---
- The two points are in the same liquid in equilibrium.
- $p_B - p_A = \mu\,g\,\Delta h$.
- $800\cdot 10 = 8000$. Multiply by $3$.
---resolution---
$$p_B - p_A = \mu\,g\,\Delta h = 800\cdot 10\cdot 3 = 24\,000\ \text{Pa}$$

**Answer:** $2.4\cdot 10^4\ \text{Pa}$.
:::

:::question hid-14
Two points inside the same homogeneous liquid in equilibrium are at the same height. We can state that:
---options---
- the point closer to the wall has greater pressure.
- the two points have the same pressure.
- the point farther from the center has greater pressure.
- the pressure depends on the mass of the container.
---hints---
- Stevin's law relates the pressure difference to the difference in depth.
- $\Delta p = \mu\,g\,\Delta h$. What happens when $\Delta h = 0$?
- If the difference in depth is zero, the pressure difference is too.
---resolution---
By Stevin's law, $\Delta p = \mu\,g\,\Delta h$. On the same horizontal, $\Delta h = 0$, so $\Delta p = 0$: the pressure is the same. That is why the surface of a liquid at rest is horizontal.

**Answer:** the two points have the same pressure.
:::

:::question hid-15
In an open U-tube, there is water ($1000\ \text{kg/m}^3$) and oil, which do not mix. Measured from the separation surface, the water column is $16\ \text{cm}$ and the oil column is $20\ \text{cm}$. What is the density of the oil, in $\text{kg/m}^3$?
---hints---
- Choose the level of the separation surface: points at that level, in a single continuous liquid, have the same pressure.
- The pressures of the two columns are equal: $\mu_1\,h_1 = \mu_2\,h_2$.
- $1000\cdot 16 = \mu_{oil}\cdot 20$. Solve for $\mu_{oil}$.
---resolution---
$$\mu_{water}\,h_{water} = \mu_{oil}\,h_{oil} \quad\Rightarrow\quad 1000\cdot 16 = \mu_{oil}\cdot 20 \quad\Rightarrow\quad \mu_{oil} = 800\ \text{kg/m}^3$$

**Answer:** $800\ \text{kg/m}^3$.
:::

:::question hid-16
An open U-tube manometer contains water. One arm is connected to a container with gas, and the water level in the open arm is $0.80\ \text{m}$ **above** the level in the gas arm. With $p_{atm} = 1.0\cdot 10^5\ \text{Pa}$, what is the pressure of the gas, in pascals? Use $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---hints---
- If the liquid is higher in the open arm, the gas is pushing the liquid harder than the atmosphere is.
- Then $p_{gas} = p_{atm} + \mu\,g\,h$.
- $\mu\,g\,h = 1000\cdot 10\cdot 0.80 = 8000$. Add the atmospheric pressure.
---resolution---
The higher level in the open arm indicates that the gas has **greater** pressure than atmospheric:

$$p_{gas} = p_{atm} + \mu\,g\,h = 1.0\cdot 10^5 + 1000\cdot 10\cdot 0.80 = 1.08\cdot 10^5\ \text{Pa}$$

**Answer:** $1.08\cdot 10^5\ \text{Pa}$.
:::

:::question hid-17
A water tank is $20\ \text{m}$ above a closed faucet. What is the gauge pressure of the water at the faucet, in pascals? Use $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---hints---
- With the faucet closed, the water is at rest, and Stevin's law holds.
- Gauge pressure is the part due only to the water column: $\mu\,g\,h$.
- Multiply $1000\cdot 10\cdot 20$.
---resolution---
$$p_{gauge} = \mu\,g\,h = 1000\cdot 10\cdot 20 = 2.0\cdot 10^5\ \text{Pa}$$

**Answer:** $2.0\cdot 10^5\ \text{Pa}$.
:::

:::question hid-18
What is the absolute pressure, in pascals, in a submarine $50\ \text{m}$ deep in the sea? Use $p_0 = 1.0\cdot 10^5\ \text{Pa}$, $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---hints---
- Absolute pressure is the total: that of the atmosphere plus that of the liquid.
- $p = p_0 + \mu\,g\,h$.
- $\mu\,g\,h = 1000\cdot 10\cdot 50 = 500\,000$. It remains to add $p_0$.
---resolution---
$$p = p_0 + \mu\,g\,h = 1.0\cdot 10^5 + 1000\cdot 10\cdot 50 = 1.0\cdot 10^5 + 5.0\cdot 10^5 = 6.0\cdot 10^5\ \text{Pa}$$

**Answer:** $6.0\cdot 10^5\ \text{Pa}$.
:::

:::question hid-19
True or false: in a liquid in equilibrium, pressure increases linearly with depth, at the rate $\mu\,g$ per meter.
---hints---
- Consider the graph of pressure versus depth, given by Stevin's law.
- $p = p_0 + \mu\,g\,h$ is a first-degree function of $h$.
- The coefficient of $h$ is $\mu\,g$: each extra meter of depth adds that amount of pressure.
---resolution---
Stevin's law says that $p = p_0 + \mu\,g\,h$. As a function of $h$, it is a straight line with slope $\mu\,g$: the pressure grows linearly, and each additional meter of depth adds $\mu\,g$ pascals (about $10\,000\ \text{Pa}$ for water).

**Answer:** true.
:::

:::question hid-20
Order the steps for finding the density of an unknown liquid in a U-tube with water, in the order in which they should be done.
---options---
- Mark the separation surface between the two liquids.
- Measure the height of each column above that surface.
- Equate the pressures at the level of the separation surface: $\mu_1\,h_1 = \mu_2\,h_2$.
- Solve for the unknown density and calculate.
---hints---
- First you need to define where the pressures will be compared.
- Before writing the equation, you need the measured data. Then comes the equation and, last, the calculation.
- The order is: mark the comparison level, measure, write the equality of pressures and only then solve for the unknown.
---resolution---
First the comparison level is identified (the separation surface), then the heights of the two columns are measured, then the pressure at that level is equated ($\mu_1\,h_1 = \mu_2\,h_2$) and, finally, the unknown density is solved for.
:::
