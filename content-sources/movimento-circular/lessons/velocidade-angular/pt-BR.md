---
title: Velocidade Angular
---

:::text
## Quão rápido o ângulo varia

Considere o raio que liga o centro da circunferência ao corpo em movimento. Enquanto o corpo anda, esse raio "varre" um ângulo. A **velocidade angular** ($\omega$) mede a rapidez com que esse ângulo varia:

$$\omega = \frac{\Delta\varphi}{\Delta t}$$

A unidade no SI é o **radiano por segundo** ($\text{rad/s}$). Também é comum encontrar $\text{graus/s}$ e $\text{rpm}$.

Como o MCU repete o mesmo movimento a cada volta, basta considerar **uma volta completa**: o ângulo varrido é $2\pi\ \text{rad}$ e o tempo gasto é o período $T$:

$$\boxed{\omega = \frac{2\pi}{T} = 2\pi f}$$

Essa é uma das fórmulas mais importantes do capítulo: ela liga a velocidade angular ao período e à frequência.
:::

:::text
## Todos os pontos de um corpo girando têm a mesma velocidade angular

Em um corpo rígido que gira em torno de um eixo (um disco, uma hélice, um ponteiro), todos os pontos dão a mesma volta no mesmo tempo. Logo, **todos têm o mesmo período, a mesma frequência e a mesma velocidade angular**, qualquer que seja a distância ao eixo.

O que muda de ponto para ponto é o raio da circunferência e, por consequência, a velocidade tangencial, tema da próxima lição.
:::

:::solved_exercise Exercício resolvido 1: de período a velocidade angular
Um disco dá uma volta completa a cada $2\ \text{s}$. Qual é a sua velocidade angular? Use $\pi = 3{,}14$.
---resolution---
$$\omega = \frac{2\pi}{T} = \frac{2\cdot 3{,}14}{2} = 3{,}14\ \text{rad/s}$$

**Resposta:** $3{,}14\ \text{rad/s}$.
:::

:::solved_exercise Exercício resolvido 2: de rpm a rad/s
Uma serra circular gira a $600\ \text{rpm}$. Determine a velocidade angular, em $\text{rad/s}$, com $\pi = 3{,}14$.
---resolution---
Convertendo para hertz: $f = \dfrac{600}{60} = 10\ \text{Hz}$.

$$\omega = 2\pi f = 2\cdot 3{,}14\cdot 10 = 62{,}8\ \text{rad/s}$$

**Resposta:** $62{,}8\ \text{rad/s}$.
:::

:::text
## A função horária angular

Como no movimento uniforme da Cinemática, a velocidade angular constante permite escrever uma função horária para a posição angular $\varphi$:

$$\varphi = \varphi_0 + \omega\,t$$

Dela saem o deslocamento angular $\Delta\varphi = \omega\,\Delta t$ e o número de voltas:

$$n = \frac{\Delta\varphi}{2\pi}$$

Para trocar de unidade, tenha em mente:

| De | Para | Como |
|---|---|---|
| rpm | Hz | dividir por $60$ |
| Hz | rad/s | multiplicar por $2\pi$ |
| rpm | rad/s | multiplicar por $\dfrac{2\pi}{60}$ |
| graus | radianos | multiplicar por $\dfrac{\pi}{180}$ |

Por exemplo, $60\ \text{rpm} = 1\ \text{Hz} = 2\pi\ \text{rad/s}$.
:::

:::solved_exercise Exercício resolvido 3: quantas voltas em um intervalo
Uma roda gira com velocidade angular constante de $20\ \text{rad/s}$. Quantas voltas ela dá em $3\ \text{s}$? Use $\pi = 3$.
---resolution---
O ângulo varrido é:

$$\Delta\varphi = \omega\,\Delta t = 20\cdot 3 = 60\ \text{rad}$$

Cada volta corresponde a $2\pi = 6\ \text{rad}$:

$$n = \frac{60}{6} = 10\ \text{voltas}$$

**Resposta:** $10$ voltas.
:::

:::text
## Velocidade angular dos ponteiros do relógio

Usando $\omega = 2\pi/T$ e $\pi = 3$:

| Ponteiro | $T$ | $\omega$ |
|---|---|---|
| Segundos | $60\ \text{s}$ | $\dfrac{6}{60} = 0{,}1\ \text{rad/s}$ |
| Minutos | $60\ \text{min}$ | $\dfrac{6}{60} = 0{,}1\ \text{rad/min}$ |
| Horas | $12\ \text{h}$ | $\dfrac{6}{12} = 0{,}5\ \text{rad/h}$ |

Note que o ponteiro dos segundos tem velocidade angular $60$ vezes maior que a do dos minutos, e este tem $12$ vezes a do ponteiro das horas. Em graus, o ponteiro dos minutos varre $6^\circ$ por minuto e o das horas, $0{,}5^\circ$ por minuto.
:::

:::solved_exercise Exercício resolvido 4: comparando os ponteiros
Qual é a razão entre as velocidades angulares do ponteiro dos segundos e do ponteiro das horas de um relógio?
---resolution---
$$\frac{\omega_s}{\omega_h} = \frac{2\pi/T_s}{2\pi/T_h} = \frac{T_h}{T_s} = \frac{12\cdot 3600}{60} = 720$$

**Resposta:** $720$. O ponteiro dos segundos gira $720$ vezes mais rápido que o das horas.
:::

:::real_world_application Estroboscópio e o efeito de "roda parada"
Em filmes, às vezes as rodas de uma carruagem parecem girar devagar ou até para trás. É que a câmera captura imagens em uma frequência fixa (por exemplo, $24$ quadros por segundo). Se a roda dá um número inteiro de voltas entre dois quadros consecutivos, ela parece parada. O mesmo princípio é usado no **estroboscópio**, que mede a frequência de rotação de uma máquina: ajusta-se a frequência dos clarões até que a peça pareça imóvel.
:::

:::curiosity A velocidade angular da Terra
A Terra dá uma volta em torno do próprio eixo em cerca de $24\ \text{h}$. Sua velocidade angular é de cerca de $7{,}3\cdot 10^{-5}\ \text{rad/s}$. É a mesma para uma pessoa em Quito, no Equador, e para outra em Porto Alegre: o que muda entre elas é a velocidade tangencial, maior no equador.
:::
