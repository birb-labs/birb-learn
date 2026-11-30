---
title: Palancas
---

:::text
## La máquina simple más antigua

Una **palanca** es una barra rígida que puede girar en torno a un punto fijo, el **punto de apoyo** (o fulcro). Sirve para multiplicar una fuerza, para cambiar su dirección o para ampliar un desplazamiento. En una palanca actúan:

- la **fuerza potente** $F_P$ (también llamada motriz o fuerza aplicada): la que hacemos;
- la **fuerza resistente** $F_R$: la que queremos vencer (el peso de una carga, la resistencia de un clavo);
- el **apoyo**: el punto en torno al cual gira la barra.

Las distancias entre el apoyo y las líneas de acción de las fuerzas son los **brazos**: $b_P$ (brazo de la potencia) y $b_R$ (brazo de la resistencia).
:::

:::text
## La condición de equilibrio

Una palanca en equilibrio satisface la segunda condición de equilibrio. Tomando el apoyo como polo, el torque de la fuerza potente compensa el de la resistente:

$$F_P\cdot b_P = F_R\cdot b_R$$

La razón entre la fuerza que vencemos y la que hacemos es la **ventaja mecánica**:

$$VM = \frac{F_R}{F_P} = \frac{b_P}{b_R}$$

Cuando $b_P > b_R$, tenemos $VM > 1$: una fuerza pequeña vence una resistencia grande. Nada es gratis: en una palanca ideal el **trabajo** se conserva, así que el punto donde aplicamos la fuerza se desplaza **más** que el punto de la carga, en la misma proporción de la ganancia de fuerza. La palanca cambia fuerza por desplazamiento.
:::

:::text
## Los tres tipos de palanca

La clasificación depende de cuál de los tres elementos queda **en el medio**:

| Tipo | Qué queda en el medio | Ventaja mecánica | Ejemplos |
|---|---|---|---|
| **De primer género** | el apoyo | puede ser mayor, igual o menor que 1 | subibaja, tijera, alicate, palanqueta |
| **De segundo género** | la resistencia | siempre mayor que 1 | carretilla, cascanueces, destapador de botellas |
| **De tercer género** | la potencia | siempre menor que 1 | pinza, antebrazo humano, caña de pescar |

En las de segundo género, el brazo de la potencia es siempre mayor que el de la resistencia, así que ganamos fuerza. En las de tercer género, ocurre lo opuesto: perdemos fuerza, pero ganamos **velocidad y amplitud** de movimiento en el punto de la carga.
:::

:::solved_exercise Ejercicio resuelto 1: carretilla
En una carretilla, una carga de $600\ \text{N}$ está a $0{,}40\ \text{m}$ del eje de la rueda (el apoyo). Las manos sujetan las manijas a $1{,}20\ \text{m}$ del eje. ¿Qué fuerza deben hacer las manos para mantener la carretilla en equilibrio? ¿Qué tipo de palanca es?
---resolution---
Con el apoyo en el eje de la rueda, $b_R = 0{,}40\ \text{m}$ y $b_P = 1{,}20\ \text{m}$:

$$F_P\cdot b_P = F_R\cdot b_R \quad\Rightarrow\quad F_P\cdot 1{,}20 = 600\cdot 0{,}40 \quad\Rightarrow\quad F_P = \frac{240}{1{,}20} = 200\ \text{N}$$

La ventaja mecánica es $VM = 600/200 = 3$. La resistencia (carga) está entre el apoyo y la potencia, luego la palanca es **de segundo género**.

**Respuesta:** $200\ \text{N}$; de segundo género.
:::

:::solved_exercise Ejercicio resuelto 2: palanqueta
Para arrancar un clavo, hay que vencer una resistencia de $1200\ \text{N}$ aplicada a $0{,}05\ \text{m}$ del apoyo de una palanqueta. Si la mano sujeta la herramienta a $0{,}60\ \text{m}$ del apoyo, ¿cuál es la fuerza mínima necesaria?
---resolution---
El apoyo está entre las dos fuerzas, por lo tanto es una palanca de primer género.

$$F_P\cdot 0{,}60 = 1200\cdot 0{,}05 \quad\Rightarrow\quad F_P = \frac{60}{0{,}60} = 100\ \text{N}$$

La ventaja mecánica es $VM = 1200/100 = 12$: con $100\ \text{N}$ vencemos $1200\ \text{N}$.

**Respuesta:** $100\ \text{N}$.
:::

:::simulator
Una palanca en acción
Imagina el apoyo como el punto central de la barra. Disminuye el brazo de la carga o aumenta el brazo de la fuerza y observa cómo cae la fuerza necesaria. Ganar fuerza es posible, pero, como muestra el simulador, solo modificando los brazos.
:::

:::solved_exercise Ejercicio resuelto 3: el antebrazo, una palanca de tercer género
Para sostener en la mano una carga de $30\ \text{N}$, el antebrazo (horizontal) queda en equilibrio con el codo como apoyo. La carga está a $0{,}35\ \text{m}$ del codo, y el músculo bíceps se inserta en el antebrazo a $0{,}04\ \text{m}$ del codo. ¿Cuál es la fuerza ejercida por el bíceps? Desprecia el peso del propio antebrazo.
---resolution---
Tomando el codo como polo, el bíceps (fuerza potente) tiene brazo $b_P = 0{,}04\ \text{m}$ y la carga (fuerza resistente) tiene brazo $b_R = 0{,}35\ \text{m}$:

$$F_P\cdot 0{,}04 = 30\cdot 0{,}35 \quad\Rightarrow\quad F_P = \frac{10{,}5}{0{,}04} = 262{,}5\ \text{N}$$

La fuerza del bíceps es casi $9$ veces el peso sostenido. La potencia está entre el apoyo y la resistencia: palanca **de tercer género**, con $VM < 1$.

**Respuesta:** $262{,}5\ \text{N}$.
:::

:::real_world_application La palanca está en tu cuerpo
La mayor parte del sistema muscular humano funciona como palancas de tercer género: el músculo actúa cerca de la articulación y la carga queda lejos de ella. Eso obliga a los músculos a hacer fuerzas mucho mayores que el peso que sostienen, pero permite movimientos amplios y rápidos, como lanzar una pelota. La cabeza apoyada en la columna, en cambio, es una palanca de primer género, y ponerse de puntillas es una palanca de segundo género.
:::

:::curiosity La romana
La antigua **balanza romana** (o romana, de platillo y pesa deslizante) es una palanca de primer género de brazos desiguales: el objeto cuelga del brazo corto, y una pesa fija se desliza a lo largo del brazo largo, graduado. Cuando la barra queda horizontal, la posición de la pesa indica la masa del objeto, por la misma relación $F_P\,b_P = F_R\,b_R$. Sigue funcionando hasta hoy en ferias y mercados.
:::
