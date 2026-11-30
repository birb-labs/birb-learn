:::question est-pm-01
¿Cuál de las magnitudes siguientes es **vectorial**?
---options---
- La masa de un cuerpo.
- La fuerza aplicada a un cuerpo.
- El tiempo de caída de una piedra.
- La temperatura de una habitación.
---hints---
- Piensa en lo que hace falta decir para describir completamente una magnitud: ¿solo un número con unidad, o también una dirección y un sentido?
- Las magnitudes vectoriales tienen módulo, dirección y sentido. Empujar una caja hacia la derecha es diferente de empujarla hacia la izquierda.
- La masa, el tiempo y la temperatura quedan completamente descritos por un número y una unidad (son escalares). Una de ellas, sin embargo, necesita dirección y sentido.
---resolution---
Una magnitud vectorial solo queda completamente determinada cuando se informan **módulo, dirección y sentido**. La fuerza es así: empujar hacia la derecha y empujar hacia la izquierda, con el mismo valor, produce efectos opuestos. La masa, el tiempo y la temperatura son escalares.

**Respuesta:** la fuerza.
:::

:::question est-pm-02
Dos fuerzas perpendiculares, de $3\ \text{N}$ y $4\ \text{N}$, actúan sobre una partícula. ¿Cuál es el módulo de la fuerza resultante, en newtons?
---hints---
- La resultante de dos fuerzas perpendiculares es la diagonal de un rectángulo cuyos lados son las dos fuerzas.
- Usa el teorema de Pitágoras: $F_R = \sqrt{F_1^2 + F_2^2}$.
- Calcula $3^2 + 4^2$ y luego extrae la raíz cuadrada del resultado.
---resolution---
Como las fuerzas son perpendiculares, vale Pitágoras:

$$F_R = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5\ \text{N}$$

**Respuesta:** $5\ \text{N}$.
:::

:::question est-pm-03
Dos fuerzas de la misma dirección y sentidos opuestos, de $9\ \text{N}$ y $4\ \text{N}$, actúan sobre una partícula. ¿Cuál es el módulo de la resultante, en newtons?
---hints---
- Cuando las fuerzas tienen sentidos opuestos, una intenta compensar a la otra.
- En ese caso, el módulo de la resultante es la diferencia entre los módulos de las fuerzas.
- Resta la menor de la mayor: $9 - 4$. La resultante apunta hacia el lado de la fuerza mayor.
---resolution---
Con sentidos opuestos, los módulos se restan:

$$F_R = |9 - 4| = 5\ \text{N}$$

La resultante tiene el sentido de la fuerza de $9\ \text{N}$.

**Respuesta:** $5\ \text{N}$.
:::

:::question est-pm-04
Dos fuerzas perpendiculares, de $12\ \text{N}$ y $16\ \text{N}$, actúan sobre un punto. ¿Cuál es el módulo de la resultante, en newtons?
---hints---
- Perpendiculares: la resultante es la hipotenusa de un triángulo rectángulo.
- $F_R = \sqrt{F_1^2 + F_2^2}$. Procura simplificar: $12$ y $16$ son múltiplos de $4$.
- Los valores $12$ y $16$ son $4\cdot 3$ y $4\cdot 4$. Piensa en el triángulo de lados $3$, $4$ y $5$, multiplicado por $4$.
---resolution---
$$F_R = \sqrt{12^2 + 16^2} = \sqrt{144 + 256} = \sqrt{400} = 20\ \text{N}$$

Atajo: es el triángulo $3$, $4$, $5$ multiplicado por $4$.

**Respuesta:** $20\ \text{N}$.
:::

:::question est-pm-05
Dos fuerzas de $10\ \text{N}$ cada una forman entre sí un ángulo de $120^\circ$. ¿Cuál es el módulo de la resultante, en newtons? Dato: $\cos 120^\circ = -0{,}5$.
---hints---
- Para un ángulo cualquiera entre las fuerzas, usa la ley de los cosenos para la resultante.
- $F_R^2 = F_1^2 + F_2^2 + 2\,F_1F_2\cos\theta$. Observa que el coseno es negativo.
- Sustituye: $100 + 100 + 2\cdot 10\cdot 10\cdot(-0{,}5)$. Los términos se combinan para dar un valor simple, cuya raíz es inmediata.
---resolution---
$$F_R^2 = 10^2 + 10^2 + 2\cdot 10\cdot 10\cdot(-0{,}5) = 100 + 100 - 100 = 100$$

$$F_R = 10\ \text{N}$$

Con $120^\circ$ entre dos fuerzas iguales, la resultante tiene el mismo módulo que cada una.

**Respuesta:** $10\ \text{N}$.
:::

:::question est-pm-06
Una fuerza de $100\ \text{N}$ forma $53^\circ$ con la horizontal. ¿Cuál es el valor, en newtons, de su componente **vertical**? Datos: $\sin 53^\circ = 0{,}8$ y $\cos 53^\circ = 0{,}6$.
---hints---
- Descomponer una fuerza es proyectarla en los ejes. La componente vertical usa una de las funciones trigonométricas del ángulo con la horizontal.
- Con el ángulo medido desde la horizontal, $F_y = F\sin\theta$ y $F_x = F\cos\theta$.
- Usa el seno dado: multiplica $100$ por $0{,}8$.
---resolution---
El ángulo se mide desde la horizontal, entonces la componente vertical es:

$$F_y = F\sin 53^\circ = 100\cdot 0{,}8 = 80\ \text{N}$$

(La componente horizontal sería $100\cdot 0{,}6 = 60\ \text{N}$.)

**Respuesta:** $80\ \text{N}$.
:::

:::question est-pm-07
Para que una **partícula** esté en equilibrio, ¿qué condiciones deben cumplirse? Marca todas las correctas.
---options---
- La suma de las componentes horizontales de las fuerzas debe ser nula.
- La suma de las componentes verticales de las fuerzas debe ser nula.
- La partícula debe estar necesariamente en reposo.
- La suma de los torques debe ser nula respecto de un eje cualquiera, de lo contrario la partícula gira.
---hints---
- Equilibrio significa que la resultante de las fuerzas es nula. En dos dimensiones, esto se escribe en dos ecuaciones.
- La condición vectorial $\vec F_R = \vec 0$ vale componente a componente. Recuerda también que existe el equilibrio dinámico: velocidad constante y distinta de cero.
- Una partícula no tiene dimensiones, por lo tanto no "gira": el torque solo tiene sentido para cuerpos extensos. Y el equilibrio no exige reposo, solo aceleración nula.
---resolution---
En el equilibrio, $\vec F_R = \vec 0$, lo que equivale a $\sum F_x = 0$ y $\sum F_y = 0$.

- La partícula **no necesita** estar en reposo: puede estar en movimiento rectilíneo uniforme (equilibrio dinámico).
- La condición de torque es del **cuerpo extenso**: una partícula no tiene dimensiones, entonces no gira.

**Respuesta:** las dos primeras afirmaciones.
:::

:::question est-pm-08
Un cuerpo de $8\ \text{kg}$ está en reposo, colgado de un hilo vertical. ¿Cuál es la tensión en el hilo, en newtons? Usa $g = 10\ \text{m/s}^2$.
---hints---
- Si el cuerpo está en reposo, la resultante es nula: lo que el hilo tira hacia arriba compensa lo que la Tierra tira hacia abajo.
- La tensión equilibra el peso: $T = P = m\,g$.
- Calcula el peso: $8\cdot 10$.
---resolution---
En equilibrio, $T - P = 0$:

$$T = P = m\,g = 8\cdot 10 = 80\ \text{N}$$

**Respuesta:** $80\ \text{N}$.
:::

:::question est-pm-09
Un bloque de $20\ \text{kg}$ se mantiene en reposo sobre un plano inclinado liso de $30^\circ$ mediante un hilo paralelo al plano. ¿Cuál es la tensión en el hilo, en newtons? Datos: $g = 10\ \text{m/s}^2$ y $\sin 30^\circ = 0{,}5$.
---hints---
- Descompón el peso en una parte paralela y otra perpendicular al plano. El hilo es paralelo al plano.
- La componente del peso paralela al plano vale $P\sin\theta$, y la tensión la equilibra.
- Calcula $P = 20\cdot 10$ y luego multiplica por $\sin 30^\circ$.
---resolution---
El peso es $P = 20\cdot 10 = 200\ \text{N}$. A lo largo del plano, la tensión equilibra la componente del peso:

$$T = P\sin 30^\circ = 200\cdot 0{,}5 = 100\ \text{N}$$

**Respuesta:** $100\ \text{N}$.
:::

:::question est-pm-10
Una lámpara de $10\ \text{kg}$ está sostenida por dos hilos iguales, cada uno formando $30^\circ$ con la horizontal. ¿Cuál es la tensión en cada hilo, en newtons? Datos: $g = 10\ \text{m/s}^2$ y $\sin 30^\circ = 0{,}5$.
---hints---
- Por simetría, las componentes horizontales de las tensiones se anulan. Solo las verticales sostienen el peso.
- Escribe el equilibrio en la vertical: dos componentes verticales, $2\,T\sin\theta$, igualan el peso.
- $P = 100\ \text{N}$ y $\sin 30^\circ = 0{,}5$. Entonces $2\cdot T\cdot 0{,}5$ iguala $100$.
---resolution---
El peso vale $P = 10\cdot 10 = 100\ \text{N}$. En la vertical:

$$2\,T\sin 30^\circ = P \quad\Rightarrow\quad 2\cdot T\cdot 0{,}5 = 100 \quad\Rightarrow\quad T = 100\ \text{N}$$

**Respuesta:** $100\ \text{N}$ en cada hilo.
:::

:::question est-pm-11
Un cuerpo de $3\ \text{kg}$ cuelga de un nudo, al cual se sujetan un hilo inclinado ($37^\circ$ con la horizontal, sujeto al techo) y un hilo horizontal (sujeto a la pared). ¿Cuál es la tensión, en newtons, en el hilo horizontal? Datos: $g = 10\ \text{m/s}^2$, $\sin 37^\circ = 0{,}6$ y $\cos 37^\circ = 0{,}8$.
---hints---
- Dibuja las tres fuerzas en el nudo: el peso (hacia abajo), la tensión del hilo inclinado y la tensión del hilo horizontal. Empieza por la vertical.
- En la vertical, solo el hilo inclinado tiene componente: $T_1\sin 37^\circ = P$. Después, en la horizontal, $T_2 = T_1\cos 37^\circ$.
- Con $P = 30\ \text{N}$, obtén $T_1$ dividiendo por $0{,}6$. El valor de $T_1$ es un número redondo; luego multiplica por $0{,}8$.
---resolution---
El peso es $P = 3\cdot 10 = 30\ \text{N}$. En la vertical (solo el hilo inclinado, $T_1$, sostiene el peso):

$$T_1\sin 37^\circ = 30 \quad\Rightarrow\quad T_1 = \frac{30}{0{,}6} = 50\ \text{N}$$

En la horizontal, el hilo horizontal ($T_2$) equilibra la componente horizontal de $T_1$:

$$T_2 = T_1\cos 37^\circ = 50\cdot 0{,}8 = 40\ \text{N}$$

**Respuesta:** $40\ \text{N}$.
:::

:::question est-pm-12
Verdadero o falso: un hilo ideal puede estirarse totalmente en la horizontal y, aun así, sostener un cuerpo pesado sujeto en su punto medio.
---hints---
- Piensa en la cuerda de tender: siempre hace una pequeña curva cuando hay ropa colgada.
- Para sostener el peso, la componente vertical de las tensiones debe valer el peso: $2\,T\sin\theta = P$.
- Si el hilo fuera perfectamente horizontal, el ángulo sería cero y el seno también. ¿Qué tensión haría falta?
---resolution---
En el punto donde el cuerpo está sujeto, $2\,T\sin\theta = P$. Si el hilo fuera perfectamente horizontal ($\theta = 0$), tendríamos $\sin\theta = 0$ y haría falta una tensión **infinita**. Por eso, en la práctica, el hilo siempre cede y forma un ángulo con la horizontal.

**Respuesta:** falso.
:::
