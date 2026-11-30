---
title: Colisiones
---

:::text
## Qué es una colisión

Una **colisión** es una interacción muy breve y muy intensa entre dos o más cuerpos. Durante el contacto, las fuerzas que los cuerpos intercambian entre sí son mucho mayores que cualquier fuerza externa (peso, fricción con el suelo). Por eso, el sistema formado por los cuerpos que chocan puede tratarse como **aislado**:

$$\boxed{\vec Q_{antes} = \vec Q_{despues}}$$

La cantidad de movimiento total **siempre** se conserva en una colisión. La energía cinética, en cambio, puede conservarse o no, y eso es lo que separa los tipos de colisión. Estudiaremos colisiones **frontales** (unidimensionales), en las que los cuerpos se mueven sobre la misma recta.
:::

:::text
## El coeficiente de restitución

En una colisión frontal, la velocidad con la que los cuerpos se **acercan** antes del choque y la velocidad con la que se **alejan** después definen el **coeficiente de restitución** $e$:

$$e = \frac{v_{alejamiento}}{v_{acercamiento}} = \frac{|v_2' - v_1'|}{|v_1 - v_2|}$$

donde $v_1$ y $v_2$ son las velocidades antes y $v_1'$ y $v_2'$ son las velocidades después del choque. Varía entre $0$ y $1$ y mide cuánto "rebotan" los cuerpos después de la colisión.

| Tipo de colisión | $e$ | Energía cinética | Qué ocurre |
|---|---|---|---|
| **Perfectamente elástica** | $e = 1$ | se conserva | los cuerpos se alejan con la misma velocidad relativa con la que se acercaron |
| **Parcialmente elástica** | $0 < e < 1$ | disminuye | parte de la energía se transforma en calor, sonido y deformación |
| **Perfectamente inelástica** | $e = 0$ | la pérdida es máxima | los cuerpos permanecen **juntos** después del choque |

Las colisiones cotidianas (bolas de billar, autos) son parcialmente elásticas. La colisión elástica perfecta es una idealización, buena para choques entre partículas y para bolas de acero o de billar.
:::

:::solved_exercise Ejercicio resuelto 1: carritos que se enganchan
Un carrito de $2{,}0\ \text{kg}$ a $3{,}0\ \text{m/s}$ choca con otro, de $1{,}0\ \text{kg}$, en reposo, y los dos quedan enganchados (colisión perfectamente inelástica). Determina la velocidad final del conjunto y la energía cinética disipada.
---resolution---
Conservación de la cantidad de movimiento, con los cuerpos juntos después del choque (misma velocidad $v'$):

$$2{,}0\cdot 3{,}0 + 1{,}0\cdot 0 = (2{,}0 + 1{,}0)\,v' \quad\Rightarrow\quad v' = \frac{6{,}0}{3{,}0} = 2{,}0\ \text{m/s}$$

Energía cinética antes y después:

$$E_{c,antes} = \frac{2{,}0\cdot 3{,}0^2}{2} = 9{,}0\ \text{J} \qquad E_{c,despues} = \frac{3{,}0\cdot 2{,}0^2}{2} = 6{,}0\ \text{J}$$

$$E_{disipada} = 9{,}0 - 6{,}0 = 3{,}0\ \text{J}$$

**Respuesta:** $v' = 2{,}0\ \text{m/s}$ y $3{,}0\ \text{J}$ disipados.
:::

:::solved_exercise Ejercicio resuelto 2: bolas de billar
Una bola de billar de $0{,}20\ \text{kg}$ a $4{,}0\ \text{m/s}$ choca frontalmente con otra, idéntica, en reposo, en una colisión perfectamente elástica. ¿Cuáles son las velocidades después del choque?
---resolution---
Conservación de la cantidad de movimiento (masas iguales, $m$):

$$m\cdot 4{,}0 + 0 = m\,v_1' + m\,v_2' \quad\Rightarrow\quad v_1' + v_2' = 4{,}0$$

Colisión elástica ($e = 1$): la velocidad relativa se mantiene.

$$v_2' - v_1' = 4{,}0 - 0 = 4{,}0$$

Sumando las dos ecuaciones: $2\,v_2' = 8{,}0$, luego $v_2' = 4{,}0\ \text{m/s}$ y $v_1' = 0$.

**Respuesta:** la primera bola se detiene y la segunda sale con $4{,}0\ \text{m/s}$: en una colisión elástica frontal entre masas iguales, los cuerpos **intercambian velocidades**.
:::

:::simulator
Colisiones elásticas e inelásticas
Varía el coeficiente de restitución de 1 (elástica) hasta 0 (perfectamente inelástica) y observa las velocidades finales, la energía disipada y la conservación de la cantidad de movimiento. Prueba también con masas iguales: con e igual a 1 intercambian velocidades, como en el ejercicio de las bolas de billar.
:::

:::solved_exercise Ejercicio resuelto 3: una colisión parcialmente elástica
Un cuerpo de $2{,}0\ \text{kg}$ a $3{,}0\ \text{m/s}$ choca frontalmente con otro de $1{,}0\ \text{kg}$ en reposo, con coeficiente de restitución $e = 0{,}5$. Determina las velocidades después del choque y la energía disipada.
---resolution---
Conservación de la cantidad de movimiento:

$$2{,}0\cdot 3{,}0 = 2{,}0\,v_1' + 1{,}0\,v_2' \quad\Rightarrow\quad 2\,v_1' + v_2' = 6$$

Coeficiente de restitución: $v_2' - v_1' = e\,(v_1 - v_2) = 0{,}5\cdot 3{,}0 = 1{,}5$.

Restando: de la segunda, $v_2' = v_1' + 1{,}5$. Sustituyendo en la primera:

$$2\,v_1' + v_1' + 1{,}5 = 6 \quad\Rightarrow\quad 3\,v_1' = 4{,}5 \quad\Rightarrow\quad v_1' = 1{,}5\ \text{m/s}, \qquad v_2' = 3{,}0\ \text{m/s}$$

Energía disipada:

$$E_{antes} = \frac{2{,}0\cdot 3{,}0^2}{2} = 9{,}0\ \text{J} \qquad E_{despues} = \frac{2{,}0\cdot 1{,}5^2}{2} + \frac{1{,}0\cdot 3{,}0^2}{2} = 2{,}25 + 4{,}5 = 6{,}75\ \text{J}$$

$$E_{disipada} = 9{,}0 - 6{,}75 = 2{,}25\ \text{J}$$

**Respuesta:** $v_1' = 1{,}5\ \text{m/s}$, $v_2' = 3{,}0\ \text{m/s}$ y $2{,}25\ \text{J}$ disipados.
:::

:::solved_exercise Ejercicio resuelto 4: el coeficiente de restitución de una pelota
Una pelota se suelta desde $1{,}0\ \text{m}$ de altura y, después de rebotar en el suelo, sube hasta $0{,}64\ \text{m}$. ¿Cuál es el coeficiente de restitución entre la pelota y el suelo?
---resolution---
El suelo está en reposo y no se mueve ($v_2 = v_2' = 0$), entonces $e = v'/v$, la razón entre la velocidad inmediatamente después y la inmediatamente antes del choque.

En una caída libre desde una altura $h$, la velocidad en la base es $v = \sqrt{2\,g\,h}$. Entonces:

$$e = \frac{v'}{v} = \frac{\sqrt{2\,g\,h'}}{\sqrt{2\,g\,h}} = \sqrt{\frac{h'}{h}} = \sqrt{\frac{0{,}64}{1{,}0}} = 0{,}8$$

**Respuesta:** $e = 0{,}8$. Consejo práctico: midiendo la altura de subida y la de caída, es fácil determinar el coeficiente de restitución.
:::

:::real_world_application Pruebas de choque y la cuna de Newton
Los autos se diseñan para que la colisión sea lo más **inelástica** posible: la carrocería se deforma, disipando energía en lugar de devolvérsela al ocupante como haría un impacto elástico. La "cuna de Newton", ese juguete de esferas de acero colgadas, muestra el otro extremo: colisiones casi elásticas, en las que el impulso pasa de esfera en esfera y la última sube con la velocidad de la primera.
:::

:::curiosity Un proyectil contra un cometa
En 2005, la sonda Deep Impact lanzó un proyectil de unos $370\ \text{kg}$ contra el cometa Tempel 1, a unos $10{,}3\ \text{km/s}$, para estudiar su interior. El núcleo del cometa tiene una masa gigantesca, de miles de millones de toneladas, y casi no cambió su velocidad: por la conservación de la cantidad de movimiento, la variación fue minúscula. Pero la energía de la colisión fue suficiente para excavar un cráter y lanzar material visible para los telescopios.
:::
