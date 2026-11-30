---
title: Impulse Theorem
---

:::text
## The link between force and motion

In the momentum lesson, we saw that $\vec F_R = \Delta\vec Q/\Delta t$. Multiplying both sides by $\Delta t$, a direct relation between impulse and the change in motion appears:

$$\boxed{\vec I_R = \Delta\vec Q = \vec Q_f - \vec Q_i}$$

> The **impulse of the net force** on a body equals the **change in momentum** of that body.

This is the **impulse theorem**. For a constant mass:

$$\vec F_R\cdot\Delta t = m\,\vec v_f - m\,\vec v_i = m\,(\vec v_f - \vec v_i)$$

It is the analog of the work-energy theorem ($W_R = \Delta KE$), but for **time**: that one relates force, distance and energy, and this one relates force, time and momentum.

**Watch the signs.** The change $\Delta\vec Q$ is a difference of vectors. In one dimension, choose a positive sense before starting: if the ball arrives at $10\ \text{m/s}$ to the left and leaves at $20\ \text{m/s}$ to the right, and right is positive, then $v_i = -10$ and $v_f = +20$, and $\Delta v = 30\ \text{m/s}$, not $10$.
:::

:::solved_exercise Solved exercise 1: kicking the ball
A $0.50\ \text{kg}$ ball reaches a player at $10\ \text{m/s}$ and is kicked back, leaving at $20\ \text{m/s}$ in the opposite sense. The contact lasts $0.020\ \text{s}$. Find the impulse and the average force on the ball.
---resolution---
Taking the sense of departure as positive, $v_i = -10\ \text{m/s}$ and $v_f = +20\ \text{m/s}$.

$$I = \Delta Q = m\,(v_f - v_i) = 0.50\cdot\big(20 - (-10)\big) = 0.50\cdot 30 = 15\ \text{N}\cdot\text{s}$$

The average force:

$$F_m = \frac{I}{\Delta t} = \frac{15}{0.020} = 750\ \text{N}$$

**Answer:** $I = 15\ \text{N}\cdot\text{s}$ and $F_m = 750\ \text{N}$.
:::

:::solved_exercise Solved exercise 2: braking a car
A $1000\ \text{kg}$ car at $20\ \text{m/s}$ is braked to a stop in $2.0\ \text{s}$. What is the average net force on it?
---resolution---
$$I = \Delta Q = m\,(v_f - v_i) = 1000\cdot(0 - 20) = -20\,000\ \text{N}\cdot\text{s}$$

$$F_m = \frac{I}{\Delta t} = \frac{-20\,000}{2.0} = -10\,000\ \text{N}$$

The negative sign indicates that the force is opposite to the motion. Its magnitude is $10\,000\ \text{N}$, equivalent to the weight of a one-ton mass.

**Answer:** $10\,000\ \text{N}$ against the motion.
:::

:::solved_exercise Solved exercise 3: the force graph
A force acts on a $2.0\ \text{kg}$ body, initially at rest, according to the $F \times t$ graph: constant at $8\ \text{N}$ from $0$ to $3\ \text{s}$, and zero afterwards. What is the body's speed after $3\ \text{s}$?
---resolution---
The impulse is the area of the rectangle under the graph:

$$I = 8\cdot 3 = 24\ \text{N}\cdot\text{s}$$

By the impulse theorem, with $v_i = 0$:

$$I = m\,(v_f - 0) \quad\Rightarrow\quad v_f = \frac{I}{m} = \frac{24}{2.0} = 12\ \text{m/s}$$

Check with the second law: $a = F/m = 8/2 = 4\ \text{m/s}^2$ and $v = a\,t = 4\cdot 3 = 12\ \text{m/s}$.

**Answer:** $12\ \text{m/s}$.
:::

:::text
## Why airbags and seat belts save lives

The impulse theorem explains a fundamental safety principle. In a collision, the occupant's body must go from the car's speed to zero. The change in momentum $\Delta Q$ is fixed. Since $F_m = \Delta Q/\Delta t$, the average force is **inversely proportional** to the stopping time.

- Without protection, the body hits the dashboard and stops in thousandths of a second: tiny $\Delta t$, huge force.
- With the **airbag** and the **belt**, the deceleration takes place over a longer interval: the same $\Delta Q$ with a larger $\Delta t$ means a much smaller average force.

The general rule is: for the same $\Delta Q$, **increasing the contact time reduces the force**.
:::

:::solved_exercise Solved exercise 4: the airbag effect
A $70\ \text{kg}$ occupant travels at $15\ \text{m/s}$ and stops in a collision. Compare the average force if he stops in $0.010\ \text{s}$ (against the dashboard) and in $0.10\ \text{s}$ (with an airbag).
---resolution---
The change in momentum is the same in both cases:

$$|\Delta Q| = m\,v = 70\cdot 15 = 1050\ \text{kg}\cdot\text{m/s}$$

Against the dashboard:

$$F_m = \frac{1050}{0.010} = 105\,000\ \text{N}$$

With the airbag:

$$F_m = \frac{1050}{0.10} = 10\,500\ \text{N}$$

**Answer:** $1.05\cdot 10^5\ \text{N}$ against the dashboard and $1.05\cdot 10^4\ \text{N}$ with the airbag, a force $10$ times smaller, because the stopping time is $10$ times longer.
:::

:::real_world_application Bending your knees when you land
When jumping from a small height, we bend our knees on touching the ground. The body must lose a fixed amount of momentum (the one gained in the fall). By bending the knees, we increase the stopping time and reduce the average force on the joints and bones. For the same reason, crash mats, acrobats' safety nets and the rubber flooring of playgrounds work: they increase $\Delta t$ to decrease $F$.
:::

:::curiosity Why a raw egg does not break on a sheet
If you throw a raw egg against a wall, it breaks. But if you throw it against a loose, stretched sheet, it may stop without breaking. The egg loses the same amount of momentum in both cases, but the sheet gives way and lengthens the stopping time, reducing the average force on the shell. It is the kitchen's airbag.
:::
