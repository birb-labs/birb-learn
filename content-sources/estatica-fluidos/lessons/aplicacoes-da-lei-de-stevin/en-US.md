---
title: Applications of Stevin's Law
---

:::text
## Two ideas to solve almost everything

Stevin's law, $p = p_0 + \mu\,g\,h$, solves many practical problems with two simple ideas:

1. **Same horizontal, same liquid, same pressure.** Within a single continuous liquid, two points at the same level have the same pressure.
2. **Pressure increases going down and decreases going up**, at the rate $\mu\,g$ per meter of height difference.

Let us apply them to three classic situations: the U-tube with two liquids, the manometer and water supply.
:::

:::text
## U-tube with two liquids that do not mix

We place two **immiscible** liquids (that do not mix), such as water and oil, in a U-tube. In equilibrium, the denser liquid stays at the bottom. To relate the heights, we choose a point on the **separation surface** between the liquids in one arm and the point **at the same level**, but in the other arm, inside the **same liquid** at the bottom. The two points have the same pressure.

If $h_1$ is the height of the column of liquid $1$ above that level and $h_2$ that of liquid $2$, and both arms are open to the atmosphere:

$$p_0 + \mu_1\,g\,h_1 = p_0 + \mu_2\,g\,h_2 \quad\Rightarrow\quad \mu_1\,h_1 = \mu_2\,h_2$$

The heights of the columns are **inversely proportional** to the densities: the less dense liquid forms the taller column.
:::

:::solved_exercise Solved exercise 1: the density of an oil
In an open U-tube, there is water ($\mu = 1000\ \text{kg/m}^3$) and oil, which do not mix. At the level of the separation surface, the water column in the other arm is $20\ \text{cm}$ high, and the oil column is $25\ \text{cm}$ high. What is the density of the oil?
---resolution---
Equating the pressures at the level of the separation surface:

$$\mu_{water}\,h_{water} = \mu_{oil}\,h_{oil} \quad\Rightarrow\quad 1000\cdot 20 = \mu_{oil}\cdot 25$$

$$\mu_{oil} = \frac{20\,000}{25} = 800\ \text{kg/m}^3$$

We can leave the heights in centimeters, because they appear on both sides of the equation.

**Answer:** $800\ \text{kg/m}^3$.
:::

:::text
## Open-tube manometer

The **manometer** is an instrument that measures the pressure of a gas inside a container. In its simplest version, it is a U-tube with a liquid (water, oil or mercury), with one arm connected to the gas and the other open to the atmosphere.

If the liquid is **higher** in the open arm, by a level difference $h$, the pressure of the gas is greater than atmospheric:

$$p_{gas} = p_{atm} + \mu\,g\,h$$

If it is higher in the gas arm, the pressure of the gas is lower: $p_{gas} = p_{atm} - \mu\,g\,h$. The difference $p_{gas} - p_{atm}$ is the **gauge** pressure of the gas.
:::

:::solved_exercise Solved exercise 2: measuring the pressure of a gas
An open U-tube manometer contains water. One arm is connected to a container with gas, and the water level in the open arm is $0.50\ \text{m}$ **above** the level in the gas arm. With $p_{atm} = 1.0\cdot 10^5\ \text{Pa}$, what is the pressure of the gas? Use $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---resolution---
The level is higher in the open arm, so the gas has **greater** pressure than the atmosphere:

$$p_{gas} = p_{atm} + \mu\,g\,h = 1.0\cdot 10^5 + 1000\cdot 10\cdot 0.50 = 1.0\cdot 10^5 + 5.0\cdot 10^3 = 1.05\cdot 10^5\ \text{Pa}$$

**Answer:** $1.05\cdot 10^5\ \text{Pa}$.
:::

:::solved_exercise Solved exercise 3: mercury manometer
A manometer with mercury ($\mu = 13\,600\ \text{kg/m}^3$) shows a level difference of $10\ \text{cm}$ between the two arms. What is the corresponding gauge pressure? Use $g = 10\ \text{m/s}^2$.
---resolution---
Converting: $h = 10\ \text{cm} = 0.10\ \text{m}$.

$$p_{gauge} = \mu\,g\,h = 13\,600\cdot 10\cdot 0.10 = 13\,600\ \text{Pa}$$

Since mercury is very dense, a level difference of a few centimeters measures considerable pressures. That is why it is used in high-sensitivity manometers and, traditionally, in measuring blood pressure (in mmHg).

**Answer:** $1.36\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Solved exercise 4: the water tank
A water tank is $15\ \text{m}$ above a faucet, which is closed. What is the gauge pressure of the water at the faucet? Use $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---resolution---
With the faucet closed, the water is at rest, and Stevin's law holds between the surface of the tank and the faucet:

$$p_{gauge} = \mu\,g\,h = 1000\cdot 10\cdot 15 = 1.5\cdot 10^5\ \text{Pa}$$

This is equivalent to about $1.5\ \text{atm}$ above atmospheric pressure. That is why, in tall buildings, the lower floors have more water pressure and the higher ones have less: the pressure only depends on the height difference up to the free surface of the tank.

**Answer:** $1.5\cdot 10^5\ \text{Pa}$.
:::

:::real_world_application Water pressure on the floors of a building
Designers of tall buildings need to control the water pressure at the faucets. On the lower floors, the pressure can be excessive and damage pipes and valves, so pressure-reducing valves are installed. On the upper floors, the pressure is low, and a pump system is sometimes needed. All of this follows directly from $p = \mu\,g\,h$.
:::

:::curiosity Blood pressure and mercury
When someone says their pressure is "12 over 8", they refer to $120$ and $80\ \text{mmHg}$: the maximum and minimum blood pressure in the arteries, in millimeters of mercury column, measured by a device that is a manometer. The unit is a legacy of Stevin's law applied to mercury, and it remains in use even with digital devices.
:::
