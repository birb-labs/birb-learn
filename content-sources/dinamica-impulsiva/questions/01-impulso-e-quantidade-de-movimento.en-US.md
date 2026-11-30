:::question dim-01
In the International System, the unit of **impulse** is:
---options---
- $\text{N}\cdot\text{m}$
- $\text{N}\cdot\text{s}$
- $\text{N/s}$
- $\text{J}$
---hints---
- Impulse is the product of two quantities: force and time.
- The unit of force is the newton and the unit of time is the second.
- Multiply the two units. Remember that the $\text{N}\cdot\text{m}$ is the unit of torque.
---resolution---
The impulse of a constant force is $I = F\cdot\Delta t$. Its unit is therefore the newton times the second: $\text{N}\cdot\text{s}$ (equivalent to $\text{kg}\cdot\text{m/s}$).

**Answer:** $\text{N}\cdot\text{s}$.
:::

:::question dim-02
A constant force of $40\ \text{N}$ acts on a body for $0.5\ \text{s}$. What is the magnitude of the impulse, in $\text{N}\cdot\text{s}$?
---hints---
- For a constant force, the impulse is the product of the force and the time it acts.
- $I = F\cdot\Delta t$.
- Multiply $40$ by $0.5$.
---resolution---
$$I = F\cdot\Delta t = 40\cdot 0.5 = 20\ \text{N}\cdot\text{s}$$

**Answer:** $20\ \text{N}\cdot\text{s}$.
:::

:::question dim-03
In a collision, the force on a body grows linearly from $0$ to $60\ \text{N}$ in $0.10\ \text{s}$ and then decreases linearly to $0$ in another $0.10\ \text{s}$. What is the impulse, in $\text{N}\cdot\text{s}$?
---hints---
- When the force varies, the impulse is measured by the area under the $F \times t$ graph.
- The graph is a triangle whose base equals the total time.
- The area of the triangle is $\dfrac{\text{base}\cdot\text{height}}{2}$, with base $0.20\ \text{s}$ and height $60\ \text{N}$.
---resolution---
The $F \times t$ graph is a triangle with base $0.20\ \text{s}$ and height $60\ \text{N}$:

$$I = \frac{1}{2}\cdot 0.20\cdot 60 = 6\ \text{N}\cdot\text{s}$$

**Answer:** $6\ \text{N}\cdot\text{s}$.
:::

:::question dim-04
A force of $300\ \text{N}$ acts for $0.02\ \text{s}$ on a body. For how long, in seconds, would a force of $20\ \text{N}$ need to act to give the same impulse?
---hints---
- Two impulses are equal when the products of force and time are equal.
- Compute the impulse of the first force and use it to find the time of the second: $\Delta t = I/F$.
- $I = 300\cdot 0.02 = 6\ \text{N}\cdot\text{s}$. Divide by $20$.
---resolution---
Impulse of the first force: $I = 300\cdot 0.02 = 6\ \text{N}\cdot\text{s}$.

$$\Delta t = \frac{I}{F} = \frac{6}{20} = 0.3\ \text{s}$$

**Answer:** $0.3\ \text{s}$.
:::

:::question dim-05
What is the magnitude of the momentum, in $\text{kg}\cdot\text{m/s}$, of a $2\ \text{kg}$ body moving at $6\ \text{m/s}$?
---hints---
- Momentum combines mass and velocity.
- $Q = m\,v$.
- Multiply $2$ by $6$.
---resolution---
$$Q = m\,v = 2\cdot 6 = 12\ \text{kg}\cdot\text{m/s}$$

**Answer:** $12\ \text{kg}\cdot\text{m/s}$.
:::

:::question dim-06
An $800\ \text{kg}$ car travels at $54\ \text{km/h}$. What is the magnitude of its momentum, in $\text{kg}\cdot\text{m/s}$?
---hints---
- Mind the units: the speed must be in meters per second.
- To convert from $\text{km/h}$ to $\text{m/s}$, divide by $3.6$.
- $54/3.6 = 15\ \text{m/s}$. Then multiply by the mass.
---resolution---
$v = \dfrac{54}{3.6} = 15\ \text{m/s}$.

$$Q = m\,v = 800\cdot 15 = 12\,000\ \text{kg}\cdot\text{m/s}$$

**Answer:** $1.2\cdot 10^4\ \text{kg}\cdot\text{m/s}$.
:::

:::question dim-07
Two bodies move in opposite senses along a line: one of $3\ \text{kg}$ at $4\ \text{m/s}$ to the right and another of $2\ \text{kg}$ at $5\ \text{m/s}$ to the left. What is the magnitude of the momentum of the system, in $\text{kg}\cdot\text{m/s}$?
---hints---
- Momentum is a vector. In one dimension, adopt a positive sense and treat the other as negative.
- $Q_{sys} = m_1v_1 + m_2v_2$, with the velocity to the left negative.
- Compute $3\cdot 4 + 2\cdot(-5)$.
---resolution---
Taking right as positive:

$$Q = 3\cdot 4 + 2\cdot(-5) = 12 - 10 = 2\ \text{kg}\cdot\text{m/s}$$

The system has momentum of magnitude $2$, to the right.

**Answer:** $2\ \text{kg}\cdot\text{m/s}$.
:::

:::question dim-08
True or false: momentum is a scalar quantity.
---hints---
- Think about the definition $\vec Q = m\,\vec v$ and what the velocity is.
- Velocity is a vector, and mass is a positive scalar.
- A scalar times a vector is a vector, with the same direction and sense (when the scalar is positive).
---resolution---
$\vec Q = m\,\vec v$ is the product of a scalar by a vector, so it is a **vector**, with the direction and sense of the velocity. That is why momenta in opposite senses can cancel.

**Answer:** false.
:::

:::question dim-09
A $0.4\ \text{kg}$ ball reaches a player at $5\ \text{m/s}$ and is hit back in the opposite sense, leaving at $15\ \text{m/s}$. What is the magnitude of the impulse on the ball, in $\text{N}\cdot\text{s}$?
---hints---
- By the impulse theorem, the impulse is the change in momentum.
- Adopt a positive sense: the initial and final velocities have opposite signs.
- $I = m\,(v_f - v_i) = 0.4\cdot(15 - (-5))$.
---resolution---
Taking the sense of departure as positive, $v_i = -5\ \text{m/s}$ and $v_f = +15\ \text{m/s}$:

$$I = \Delta Q = m\,(v_f - v_i) = 0.4\cdot(15 + 5) = 0.4\cdot 20 = 8\ \text{N}\cdot\text{s}$$

**Answer:** $8\ \text{N}\cdot\text{s}$.
:::

:::question dim-10
In the previous exercise, the ball's contact with the player lasts $0.010\ \text{s}$. What is the magnitude of the average force on the ball, in newtons? Consider the impulse to be $8\ \text{N}\cdot\text{s}$.
---hints---
- The average force relates the impulse to the time of action.
- $I = F_m\,\Delta t$.
- $F_m = I/\Delta t = 8/0.010$.
---resolution---
$$F_m = \frac{I}{\Delta t} = \frac{8}{0.010} = 800\ \text{N}$$

**Answer:** $800\ \text{N}$.
:::

:::question dim-11
A $900\ \text{kg}$ car at $10\ \text{m/s}$ is braked to a stop in $3.0\ \text{s}$. What is the magnitude of the average net force, in newtons?
---hints---
- By the impulse theorem, $F_m\,\Delta t = \Delta Q$.
- The change in momentum goes from $m\,v$ to zero: $|\Delta Q| = m\,v$.
- $|\Delta Q| = 900\cdot 10 = 9000$. Divide by $3.0$.
---resolution---
$$|\Delta Q| = m\,v = 900\cdot 10 = 9000\ \text{kg}\cdot\text{m/s}$$

$$F_m = \frac{|\Delta Q|}{\Delta t} = \frac{9000}{3.0} = 3000\ \text{N}$$

**Answer:** $3000\ \text{N}$.
:::

:::question dim-12
A $60\ \text{kg}$ occupant travels at $20\ \text{m/s}$ and is stopped by an airbag in $0.20\ \text{s}$. What is the magnitude of the average force on the occupant, in newtons?
---hints---
- The change in momentum is the same with or without an airbag; what changes is the stopping time.
- $F_m = \dfrac{|\Delta Q|}{\Delta t}$, and $|\Delta Q| = m\,v$ (the occupant ends at rest).
- $|\Delta Q| = 60\cdot 20 = 1200$. Divide by $0.20$.
---resolution---
$$|\Delta Q| = m\,v = 60\cdot 20 = 1200\ \text{kg}\cdot\text{m/s}$$

$$F_m = \frac{1200}{0.20} = 6000\ \text{N}$$

Without the airbag, stopping in $0.02\ \text{s}$, the average force would be ten times larger.

**Answer:** $6000\ \text{N}$.
:::
