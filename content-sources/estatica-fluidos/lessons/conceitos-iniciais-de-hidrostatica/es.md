---
title: Conceptos Iniciales de Hidrostática
---

:::text
## Qué es un fluido

**Fluido** es toda sustancia que **fluye** y toma la forma del recipiente que la contiene: los **líquidos** y los **gases**. La **Hidrostática** estudia los fluidos **en reposo**, principalmente los líquidos: cómo se distribuye la presión dentro de ellos, por qué algunos objetos flotan y cómo transmitimos fuerzas por medio de un líquido.

Dos magnitudes son la base de todo el capítulo: la **densidad** (masa por unidad de volumen) y la **presión**.
:::

:::text
## Densidad

La **densidad** de una sustancia (también llamada **densidad absoluta**) es la razón entre la masa de una muestra y el volumen que ocupa:

$$\mu = \frac{m}{V}$$

La unidad en el SI es el $\text{kg/m}^3$. Una unidad muy usada es el $\text{g/cm}^3$, y la conversión es:

$$1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$$

Otras equivalencias útiles de volumen: $1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$ y $1\ \text{mL} = 1\ \text{cm}^3$.

| Sustancia | Densidad ($\text{kg/m}^3$) |
|---|---|
| Aire (a nivel del mar) | $1{,}2$ |
| Hielo | $920$ |
| Alcohol etílico | $800$ |
| Agua | $1000$ |
| Aluminio | $2700$ |
| Hierro | $7800$ |
| Plomo | $11300$ |
| Mercurio | $13600$ |

**Densidad relativa.** Es la razón entre la densidad de una sustancia y la del agua: no tiene unidad. Un material de densidad relativa $0{,}8$ tiene $800\ \text{kg/m}^3$. En general, en los exámenes, "densidad" se usa para ambas ideas, y el contexto dice si hay unidad.

**Atención:** la densidad es una propiedad de la **sustancia** (en ciertas condiciones). La **densidad de un objeto**, en cambio, puede ser menor que la del material del que está hecho, si el objeto es hueco, como un barco de acero.
:::

:::solved_exercise Ejercicio resuelto 1: densidad de un bloque
Un bloque tiene masa de $200\ \text{g}$ y volumen de $250\ \text{cm}^3$. Calcula su densidad en $\text{g/cm}^3$ y en $\text{kg/m}^3$. ¿Flotaría en agua?
---resolution---
$$\mu = \frac{m}{V} = \frac{200}{250} = 0{,}8\ \text{g/cm}^3$$

Convirtiendo: $0{,}8\ \text{g/cm}^3 = 0{,}8\cdot 1000 = 800\ \text{kg/m}^3$.

Como $800 < 1000\ \text{kg/m}^3$ (agua), el bloque es menos denso que el agua y **flotaría**.

**Respuesta:** $0{,}8\ \text{g/cm}^3 = 800\ \text{kg/m}^3$; flota.
:::

:::solved_exercise Ejercicio resuelto 2: la masa de agua de una piscina
Una piscina tiene $5\ \text{m}$ de largo, $2\ \text{m}$ de ancho y $1\ \text{m}$ de profundidad, completamente llena de agua ($\mu = 1000\ \text{kg/m}^3$). ¿Cuál es la masa del agua?
---resolution---
El volumen es $V = 5\cdot 2\cdot 1 = 10\ \text{m}^3$. Entonces:

$$m = \mu\,V = 1000\cdot 10 = 10\,000\ \text{kg}$$

**Respuesta:** $10\,000\ \text{kg}$, o $10$ toneladas.
:::

:::text
## Presión

Cuando una fuerza $F$ actúa **perpendicularmente** sobre una superficie de área $A$, la **presión** media sobre ella es:

$$P = \frac{F}{A}$$

La presión mide **cómo se distribuye la fuerza** en el área. La misma fuerza produce efectos muy diferentes según el área de contacto: un cuchillo afilado corta porque concentra la fuerza en un área minúscula; una raqueta de nieve evita que la persona se hunda porque reparte el peso en un área grande.

La unidad en el SI es el **pascal** (Pa):

$$1\ \text{Pa} = 1\ \text{N/m}^2$$

Otras unidades comunes y sus relaciones aproximadas:

- $1\ \text{atm} \approx 1{,}0\cdot 10^5\ \text{Pa}$ (valor exacto: $1{,}013\cdot 10^5\ \text{Pa}$);
- $1\ \text{atm} = 760\ \text{mmHg} = 76\ \text{cmHg}$;
- $1\ \text{bar} = 10^5\ \text{Pa}$.

En los fluidos, la presión en un punto actúa en **todas las direcciones** y siempre **perpendicularmente** a las paredes que lo limitan. Es una magnitud **escalar**.
:::

:::solved_exercise Ejercicio resuelto 3: de pie sobre un pie y sobre dos pies
Una persona de $60\ \text{kg}$ está de pie. El área total de contacto de sus dos pies con el suelo es de $0{,}03\ \text{m}^2$. ¿Qué presión ejerce sobre el suelo? ¿Y si se apoya en un solo pie? Dato: $g = 10\ \text{m/s}^2$.
---resolution---
El peso es $P = m\,g = 60\cdot 10 = 600\ \text{N}$, y la fuerza es perpendicular al suelo.

Dos pies ($A = 0{,}03\ \text{m}^2$):

$$p = \frac{F}{A} = \frac{600}{0{,}03} = 20\,000\ \text{Pa}$$

Un pie (mitad del área, $A = 0{,}015\ \text{m}^2$):

$$p = \frac{600}{0{,}015} = 40\,000\ \text{Pa}$$

**Respuesta:** $20\,000\ \text{Pa}$ con dos pies y $40\,000\ \text{Pa}$ con un pie: la presión se duplica cuando el área se reduce a la mitad.
:::

:::solved_exercise Ejercicio resuelto 4: la punta de una chinche
Una persona empuja una chinche con una fuerza de $20\ \text{N}$. La punta tiene área de $0{,}25\ \text{mm}^2$. ¿Cuál es la presión en la punta? Dato: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.
---resolution---
El área de la punta es $A = 0{,}25\cdot 10^{-6} = 2{,}5\cdot 10^{-7}\ \text{m}^2$.

$$p = \frac{F}{A} = \frac{20}{2{,}5\cdot 10^{-7}} = 8\cdot 10^{7}\ \text{Pa}$$

La presión equivale a $800$ veces la presión atmosférica, lo que explica por qué la punta penetra en la madera.

**Respuesta:** $8\cdot 10^{7}\ \text{Pa}$.
:::

:::real_world_application Tacones, zapatillas y neumáticos
Una persona con tacón fino puede causar más daño a un piso de madera que un elefante de patas anchas: el área del tacón es minúscula, y la presión sobre el suelo es enorme. Por la misma razón, los tractores usan orugas anchas para no hundirse en terreno blando, y los cuchillos y las agujas tienen puntas afiladas. En todos los casos, para modificar la presión, lo que se modifica es el **área de contacto**.
:::

:::curiosity La cama de clavos
Acostarse sobre una cama de clavos no lastima porque el peso del cuerpo se distribuye en **cientos** de puntas. La fuerza total es la misma, pero, dividida por una gran área total de contacto, la presión en cada punta queda por debajo de lo necesario para perforar la piel. En un solo clavo, el resultado sería otro: es la misma situación de la chinche del Ejercicio 4.
:::
