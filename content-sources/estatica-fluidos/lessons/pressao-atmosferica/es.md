---
title: Presión Atmosférica
---

:::text
## Vivimos en el fondo de un océano de aire

El aire tiene masa y, por lo tanto, **peso**. La capa de aire que envuelve la Tierra, la **atmósfera**, tiene decenas de kilómetros de espesor, y su peso ejerce una presión sobre todo lo que está en la superficie: la **presión atmosférica**. No la sentimos en el día a día porque nuestro cuerpo está en equilibrio con ella, ya que la presión dentro de nosotros es la misma que la de afuera. Pero es grande: a nivel del mar vale cerca de $10^5\ \text{Pa}$, lo que equivale aproximadamente a $10$ toneladas de aire sobre cada metro cuadrado.

Hay dos diferencias importantes respecto de los líquidos:

- el aire es **compresible**: su densidad disminuye con la altitud, así que la presión no disminuye linealmente con la altura;
- la atmósfera **no tiene una superficie libre** bien definida, así que no se usa $\mu\,g\,h$ con una densidad constante para calcular la presión a grandes alturas.

De modo general, la presión atmosférica **disminuye con la altitud**: en Brasilia ($\approx 1100\ \text{m}$) es un poco menor que en el litoral, y en la cima del Everest ($\approx 8850\ \text{m}$) vale cerca de un tercio del valor a nivel del mar.
:::

:::text
## El experimento de Torricelli

En 1643, el físico italiano **Evangelista Torricelli** midió la presión atmosférica con un experimento simple:

1. Llenó de mercurio un tubo de vidrio de cerca de $1\ \text{m}$ de largo, cerrado en un extremo.
2. Tapó el extremo abierto con el dedo, dio vuelta el tubo y sumergió ese extremo en una cubeta que también tenía mercurio.
3. Al soltar el dedo, la columna bajó un poco y se **estabilizó** a cerca de $76\ \text{cm}$ por encima del nivel de la cubeta, dejando un espacio vacío (el vacío de Torricelli) sobre el mercurio.

Lo que sostiene la columna es la **presión atmosférica** que actúa sobre la superficie del mercurio de la cubeta. Por la ley de Stevin, la presión en la base de la columna (al nivel de la cubeta) es la presión atmosférica, que equilibra la presión de la columna de mercurio, pues arriba hay vacío:

$$p_{atm} = \mu_{Hg}\,g\,h$$

A nivel del mar y a $0\ ^\circ\text{C}$, $h = 76\ \text{cm}$, de ahí las equivalencias:

$$1\ \text{atm} = 76\ \text{cmHg} = 760\ \text{mmHg} \approx 1{,}01\cdot 10^5\ \text{Pa}$$

Este aparato es el **barómetro de mercurio**. La altura de la columna **no depende** de la inclinación del tubo, de su diámetro ni de la cantidad de mercurio en la cubeta: depende solo de la presión atmosférica, de la densidad del líquido y de $g$.
:::

:::solved_exercise Ejercicio resuelto 1: un barómetro de agua
Si Torricelli hubiera usado **agua** en lugar de mercurio, ¿cuál sería la altura de la columna a nivel del mar? Considera $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, $\mu_{agua} = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---resolution---
$$p_{atm} = \mu\,g\,h \quad\Rightarrow\quad h = \frac{p_{atm}}{\mu\,g} = \frac{1{,}0\cdot 10^5}{1000\cdot 10} = 10\ \text{m}$$

Una columna de $10\ \text{m}$ sería impracticable, y esa es una de las razones por las que Torricelli eligió el mercurio, que es $13{,}6$ veces más denso y lleva a una columna de menos de $1\ \text{m}$.

**Respuesta:** $10\ \text{m}$ de altura.
:::

:::solved_exercise Ejercicio resuelto 2: presión en una montaña
En una montaña, un barómetro de mercurio indica $60\ \text{cmHg}$. ¿Cuál es la presión atmosférica en atmósferas y en pascales? Usa $1\ \text{atm} = 76\ \text{cmHg} \approx 1{,}0\cdot 10^5\ \text{Pa}$.
---resolution---
Por regla de tres:

$$p = \frac{60}{76}\ \text{atm} \approx 0{,}79\ \text{atm}$$

En pascales:

$$p \approx 0{,}79\cdot 1{,}0\cdot 10^5 \approx 7{,}9\cdot 10^4\ \text{Pa}$$

**Respuesta:** aproximadamente $0{,}79\ \text{atm}$, o $7{,}9\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Ejercicio resuelto 3: la presión total bajo el agua
¿Cuál es la presión absoluta en un punto a $20\ \text{m}$ de profundidad en un lago a nivel del mar? Da la respuesta en atmósferas. Usa $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, $\mu = 1000\ \text{kg/m}^3$ y $g = 10\ \text{m/s}^2$.
---resolution---
La presión del agua es $\mu\,g\,h = 1000\cdot 10\cdot 20 = 2{,}0\cdot 10^5\ \text{Pa}$, es decir, $2\ \text{atm}$. Sumando la atmósfera:

$$p = 1{,}0\cdot 10^5 + 2{,}0\cdot 10^5 = 3{,}0\cdot 10^5\ \text{Pa} = 3\ \text{atm}$$

Regla práctica: cada $10\ \text{m}$ de profundidad en el agua, la presión aumenta $1$ atmósfera.

**Respuesta:** $3\ \text{atm}$.
:::

:::real_world_application Ventosas, pajitas y aviones
Una ventosa se pega a la pared porque se retira el aire de debajo de ella, y la presión atmosférica de afuera la presiona contra la superficie. Al beber con una pajita, reduces la presión dentro de la pajita, y la presión atmosférica sobre el líquido del vaso lo empuja hacia adentro de la pajita, hasta tu boca. En los aviones, la cabina está presurizada porque, a $10\,000\ \text{m}$ de altitud, la presión externa es demasiado baja para el cuerpo humano.
:::

:::curiosity Los hemisferios de Magdeburgo
En 1654, el alemán **Otto von Guericke** unió dos hemisferios de bronce, sacó el aire del interior y mostró que dos equipos de caballos tirando en sentidos opuestos no lograban separarlos. Lo que los mantenía unidos era la presión atmosférica empujando por fuera, sin el contrapeso del aire de dentro. Réplicas de los hemisferios se siguen usando en demostraciones para mostrar el poder de la presión del aire.
:::
