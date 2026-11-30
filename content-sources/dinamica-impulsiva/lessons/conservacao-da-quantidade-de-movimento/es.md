---
title: Conservación de la Cantidad de Movimiento
---

:::text
## Sistemas aislados

Por el teorema del impulso, $\vec I_R = \Delta\vec Q$. Si el impulso de las fuerzas que actúan **desde fuera** sobre un sistema de cuerpos es nulo, la cantidad de movimiento del sistema **no cambia**. Llamamos **fuerzas internas** a las que los cuerpos del sistema ejercen unos sobre otros (siempre en pares de acción y reacción, que se cancelan en la suma) y **fuerzas externas** a las ejercidas por agentes de fuera del sistema.

Un sistema está **aislado** (o mecánicamente aislado) cuando:

- la resultante de las fuerzas externas es nula, o
- las fuerzas externas existen, pero son **despreciables** frente a las internas durante el intervalo estudiado (lo que ocurre en explosiones y choques, por ser muy rápidos).

Para un sistema aislado:

$$\boxed{\vec Q_{antes} = \vec Q_{despues}}$$

Es el **principio de conservación de la cantidad de movimiento**: una de las leyes más generales y fundamentales de la física, válida desde la escala atómica hasta la astronómica.
:::

:::text
## Cómo resolver problemas

1. Identifica el **sistema** (todos los cuerpos que interactúan) y confirma que puede tratarse como aislado.
2. Elige un **sentido positivo** para la recta del movimiento (en dos dimensiones, conserva cada componente por separado).
3. Escribe $Q_{antes}$ y $Q_{despues}$ como la suma de las cantidades de movimiento de cada cuerpo, **con signo**.
4. Iguala y resuelve.

Dos casos típicos:

- **Explosiones y separaciones** (disparo de un cañón, un patinador que empuja a otro, la expulsión de combustible de un cohete): el sistema parte del **reposo** ($Q_{antes} = 0$), y las partes salen en sentidos opuestos con cantidades de movimiento de igual módulo.
- **Colisiones:** se estudian en la próxima lección.
:::

:::solved_exercise Ejercicio resuelto 1: el retroceso de un cañón
Un cañón de $1000\ \text{kg}$, inicialmente en reposo, dispara un proyectil de $10\ \text{kg}$ con velocidad de $200\ \text{m/s}$. Calcula la velocidad de retroceso del cañón, despreciando fuerzas externas horizontales.
---resolution---
Antes del disparo, el sistema está en reposo: $Q_{antes} = 0$. Adoptando el sentido del proyectil como positivo:

$$0 = m_p\,v_p + m_c\,v_c \quad\Rightarrow\quad 0 = 10\cdot 200 + 1000\cdot v_c \quad\Rightarrow\quad v_c = -2\ \text{m/s}$$

**Respuesta:** el cañón retrocede con $2\ \text{m/s}$, en sentido opuesto al del proyectil.
:::

:::solved_exercise Ejercicio resuelto 2: dos patinadores se empujan
Un adulto de $60\ \text{kg}$ y un niño de $20\ \text{kg}$ están quietos sobre el hielo, uno frente al otro. Se empujan y el niño sale con $3\ \text{m/s}$. ¿Cuál es la velocidad del adulto, despreciando la fricción?
---resolution---
El sistema parte del reposo, entonces $Q_{antes} = 0$. Adoptando el sentido del niño como positivo:

$$0 = m_c\,v_c + m_a\,v_a \quad\Rightarrow\quad 0 = 20\cdot 3 + 60\cdot v_a \quad\Rightarrow\quad v_a = -1\ \text{m/s}$$

**Respuesta:** el adulto se mueve a $1\ \text{m/s}$ en sentido opuesto. La razón de las velocidades es la inversa de la razón de las masas: el niño, con un tercio de la masa, tiene el triple de la velocidad.
:::

:::solved_exercise Ejercicio resuelto 3: la explosión de un proyectil
Un proyectil de $2{,}0\ \text{kg}$ se mueve horizontalmente a $10\ \text{m/s}$ y explota en dos fragmentos de $1{,}0\ \text{kg}$ cada uno. Un fragmento continúa en el mismo sentido, con $25\ \text{m/s}$. ¿Cuál es la velocidad del otro?
---resolution---
La explosión es rápida y las fuerzas internas son enormes: el sistema puede tratarse como aislado. Sentido positivo: el del movimiento inicial.

$$Q_{antes} = 2{,}0\cdot 10 = 20\ \text{kg}\cdot\text{m/s}$$

$$Q_{despues} = 1{,}0\cdot 25 + 1{,}0\cdot v = 25 + v$$

Igualando:

$$20 = 25 + v \quad\Rightarrow\quad v = -5\ \text{m/s}$$

**Respuesta:** el otro fragmento se mueve a $5\ \text{m/s}$ en sentido opuesto al del proyectil inicial. Observa que la energía cinética **aumentó** (la explosión libera energía química), pero la cantidad de movimiento se conservó.
:::

:::simulator
La cantidad de movimiento antes y después
En el simulador, la cantidad de movimiento del sistema antes y después es siempre igual, sea cual sea el coeficiente de restitución. Cambia las masas y las velocidades y comprueba: la energía cinética puede perderse, pero la cantidad de movimiento no.
:::

:::real_world_application Cohetes en el vacío
¿Cómo se mueve un cohete en el vacío, donde no hay aire en qué apoyarse? **Expulsa gases** a gran velocidad hacia atrás. El sistema "cohete más gases" parte del reposo con $Q = 0$. Para que la suma siga siendo cero, el cohete adquiere cantidad de movimiento hacia adelante, igual y opuesta a la de los gases. Es la conservación de la cantidad de movimiento, y no necesita nada contra qué "empujar".
:::

:::curiosity Por qué la cantidad de movimiento siempre se conserva
Hay una razón profunda detrás de la conservación: según un resultado de la física teórica (el teorema de Noether), la conservación de la cantidad de movimiento se deriva de que las leyes físicas son las mismas en cualquier lugar del espacio. Si repites un experimento en otra posición, obtienes el mismo resultado. Esa simetría del espacio implica la conservación.
:::
