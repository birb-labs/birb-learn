---
title: Atmospheric Pressure
---

:::text
## We live at the bottom of an ocean of air

Air has mass and, therefore, **weight**. The layer of air that surrounds the Earth, the **atmosphere**, is tens of kilometers thick, and its weight exerts a pressure on everything at the surface: the **atmospheric pressure**. We do not feel it day to day because our body is in equilibrium with it, since the pressure inside us is the same as the pressure outside. But it is large: at sea level it is about $10^5\ \text{Pa}$, which is equivalent to roughly $10$ tonnes of air on each square meter.

There are two important differences compared with liquids:

- air is **compressible**: its density decreases with altitude, so the pressure does not decrease linearly with height;
- the atmosphere **has no well-defined free surface**, so we do not use $\mu\,g\,h$ with a constant density to calculate the pressure at great heights.

In general, atmospheric pressure **decreases with altitude**: in Brasília ($\approx 1100\ \text{m}$) it is a little lower than on the coast, and at the summit of Everest ($\approx 8850\ \text{m}$) it is about one third of the sea-level value.
:::

:::text
## Torricelli's experiment

In 1643, the Italian physicist **Evangelista Torricelli** measured atmospheric pressure with a simple experiment:

1. He filled with mercury a glass tube about $1\ \text{m}$ long, closed at one end.
2. He covered the open end with his finger, turned the tube over and dipped that end into a basin also containing mercury.
3. When he released his finger, the column dropped a little and **stabilized** at about $76\ \text{cm}$ above the level of the basin, leaving an empty space (Torricelli's vacuum) above the mercury.

What supports the column is the **atmospheric pressure** acting on the surface of the mercury in the basin. By Stevin's law, the pressure at the base of the column (at the level of the basin) is the atmospheric pressure, which balances the pressure of the mercury column, since there is vacuum at the top:

$$p_{atm} = \mu_{Hg}\,g\,h$$

At sea level and at $0\ ^\circ\text{C}$, $h = 76\ \text{cm}$, hence the equivalences:

$$1\ \text{atm} = 76\ \text{cmHg} = 760\ \text{mmHg} \approx 1.01\cdot 10^5\ \text{Pa}$$

This device is the **mercury barometer**. The height of the column **does not depend** on the inclination of the tube, its diameter or the amount of mercury in the basin: it depends only on atmospheric pressure, the density of the liquid and $g$.
:::

:::solved_exercise Solved exercise 1: a water barometer
If Torricelli had used **water** instead of mercury, what would the height of the column be at sea level? Consider $p_{atm} = 1.0\cdot 10^5\ \text{Pa}$, $\mu_{water} = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---resolution---
$$p_{atm} = \mu\,g\,h \quad\Rightarrow\quad h = \frac{p_{atm}}{\mu\,g} = \frac{1.0\cdot 10^5}{1000\cdot 10} = 10\ \text{m}$$

A $10\ \text{m}$ column would be impractical, and that is one of the reasons Torricelli chose mercury, which is $13.6$ times denser and leads to a column under $1\ \text{m}$.

**Answer:** $10\ \text{m}$ high.
:::

:::solved_exercise Solved exercise 2: pressure on a mountain
On a mountain, a mercury barometer reads $60\ \text{cmHg}$. What is the atmospheric pressure in atmospheres and in pascals? Use $1\ \text{atm} = 76\ \text{cmHg} \approx 1.0\cdot 10^5\ \text{Pa}$.
---resolution---
By the rule of three:

$$p = \frac{60}{76}\ \text{atm} \approx 0.79\ \text{atm}$$

In pascals:

$$p \approx 0.79\cdot 1.0\cdot 10^5 \approx 7.9\cdot 10^4\ \text{Pa}$$

**Answer:** approximately $0.79\ \text{atm}$, or $7.9\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Solved exercise 3: the total pressure under water
What is the absolute pressure at a point $20\ \text{m}$ deep in a lake at sea level? Give the answer in atmospheres. Use $p_{atm} = 1.0\cdot 10^5\ \text{Pa}$, $\mu = 1000\ \text{kg/m}^3$ and $g = 10\ \text{m/s}^2$.
---resolution---
The pressure of the water is $\mu\,g\,h = 1000\cdot 10\cdot 20 = 2.0\cdot 10^5\ \text{Pa}$, that is, $2\ \text{atm}$. Adding the atmosphere:

$$p = 1.0\cdot 10^5 + 2.0\cdot 10^5 = 3.0\cdot 10^5\ \text{Pa} = 3\ \text{atm}$$

Rule of thumb: for every $10\ \text{m}$ of depth in water, the pressure increases by $1$ atmosphere.

**Answer:** $3\ \text{atm}$.
:::

:::real_world_application Suction cups, straws and airplanes
A suction cup sticks to the wall because the air is removed from under it, and the outside atmospheric pressure presses it against the surface. When drinking with a straw, you reduce the pressure inside the straw, and the atmospheric pressure on the liquid in the glass pushes it into the straw, up to your mouth. In airplanes, the cabin is pressurized because, at $10\,000\ \text{m}$ of altitude, the outside pressure is too low for the human body.
:::

:::curiosity The Magdeburg hemispheres
In 1654, the German **Otto von Guericke** joined two bronze hemispheres, removed the air from the inside and showed that two teams of horses pulling in opposite directions could not separate them. What held them together was atmospheric pressure pushing from outside, without the counterweight of the air inside. Replicas of the hemispheres are still used in demonstrations to show the power of air pressure.
:::
