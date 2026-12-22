---
title: Velocidade Tangencial
---

:::text
## A velocidade de quem percorre o arco

A **velocidade tangencial** (ou **linear**) $v$ é a velocidade com que o corpo percorre o arco da circunferência. Ela é a mesma velocidade escalar que você conhece da Cinemática:

$$v = \frac{\Delta s}{\Delta t}$$

Em uma volta completa, o corpo percorre o perímetro $2\pi R$ no tempo de um período $T$:

$$v = \frac{2\pi R}{T} = 2\pi R f$$

O nome "tangencial" vem da direção do vetor velocidade: em cada ponto, ele é **tangente** à circunferência, ou seja, perpendicular ao raio. Se o corpo se soltasse da trajetória (por exemplo, a pedra largada por uma funda), ele sairia em linha reta ao longo dessa tangente.
:::

:::text
## A relação entre $v$ e $\omega$

Como $\omega = 2\pi/T$, a expressão acima pode ser reescrita de forma muito útil:

$$\boxed{v = \omega\,R}$$

Essa relação mostra que, em um corpo que gira, todos os pontos têm a **mesma** velocidade angular $\omega$, mas a velocidade tangencial é **proporcional ao raio**: quanto mais longe do eixo, maior $v$.

| Ponto do corpo | Raio | $\omega$ | $v$ |
|---|---|---|---|
| No eixo | $0$ | igual | $0$ |
| Na metade do raio | $R/2$ | igual | $v_{max}/2$ |
| Na borda | $R$ | igual | $v_{max}$ |

Resumo das relações do MCU:

$$\omega = \frac{\Delta\varphi}{\Delta t} = \frac{2\pi}{T} = 2\pi f \qquad v = \frac{\Delta s}{\Delta t} = \omega R = \frac{2\pi R}{T} = 2\pi R f$$
:::

:::solved_exercise Exercício resolvido 1: a borda de uma roda
Uma roda de raio $0{,}5\ \text{m}$ gira com frequência de $4\ \text{Hz}$. Calcule a velocidade angular e a velocidade tangencial de um ponto da borda. Use $\pi = 3$.
---resolution---
$$\omega = 2\pi f = 2\cdot 3\cdot 4 = 24\ \text{rad/s}$$

$$v = \omega R = 24\cdot 0{,}5 = 12\ \text{m/s}$$

**Resposta:** $\omega = 24\ \text{rad/s}$ e $v = 12\ \text{m/s}$.
:::

:::solved_exercise Exercício resolvido 2: dois pontos do mesmo disco
Um disco gira com $\omega = 10\ \text{rad/s}$. Compare as velocidades tangenciais de um ponto A, a $0{,}1\ \text{m}$ do centro, e de um ponto B, a $0{,}3\ \text{m}$ do centro.
---resolution---
$$v_A = \omega R_A = 10\cdot 0{,}1 = 1\ \text{m/s} \qquad v_B = \omega R_B = 10\cdot 0{,}3 = 3\ \text{m/s}$$

**Resposta:** $v_A = 1\ \text{m/s}$ e $v_B = 3\ \text{m/s}$. As velocidades angulares são iguais, mas B, mais distante do eixo, é três vezes mais rápido.
:::

:::text
## Conversão de unidades de velocidade

Nos exercícios de vestibular, a velocidade costuma vir em $\text{km/h}$ e o raio em centímetros. Lembre-se:

$$1\ \text{m/s} = 3{,}6\ \text{km/h} \qquad 1\ \text{km/h} = \frac{1}{3{,}6}\ \text{m/s}$$

$$1\ \text{m} = 100\ \text{cm} \qquad 1\ \text{cm} = 0{,}01\ \text{m}$$

Uma estratégia segura: converta tudo para o SI ($\text{m}$, $\text{s}$, $\text{rad/s}$) antes de aplicar qualquer fórmula.
:::

:::solved_exercise Exercício resolvido 3: velocidade de um carro e rotação da roda
Um carro viaja a $72\ \text{km/h}$ e suas rodas têm raio de $0{,}30\ \text{m}$. Sem deslizamento, qual é a frequência de rotação das rodas, em Hz? Use $\pi = 3$.
---resolution---
Sem deslizamento, a velocidade do carro é igual à velocidade tangencial da borda da roda:

$$v = \frac{72}{3{,}6} = 20\ \text{m/s}$$

$$\omega = \frac{v}{R} = \frac{20}{0{,}30} = \frac{200}{3}\ \text{rad/s}$$

$$f = \frac{\omega}{2\pi} = \frac{200/3}{6} = \frac{100}{9} \approx 11\ \text{Hz}$$

**Resposta:** aproximadamente $11\ \text{Hz}$, ou cerca de $670\ \text{rpm}$.
:::

:::text
## Velocidade tangencial e a Terra

Em todos os pontos da Terra o período de rotação é de $24\ \text{h}$, logo todos têm a mesma $\omega$. A velocidade tangencial, porém, depende da distância ao eixo, que é menor quanto maior a latitude. No equador o raio da circunferência descrita é o maior (cerca de $6400\ \text{km}$); nos polos, é zero.

Com $\pi = 3$ e $R = 6400\ \text{km}$:

$$v = \frac{2\pi R}{T} = \frac{2\cdot 3\cdot 6400}{24} = 1600\ \text{km/h}$$

Esse é, aproximadamente, o valor da velocidade de um habitante do equador causada pela rotação da Terra.
:::

:::real_world_application Por que o ponteiro dos segundos de uma parede é "rápido na ponta"
O ponteiro dos segundos de um relógio de parede de $15\ \text{cm}$ tem $\omega = 2\pi/60 \approx 0{,}105\ \text{rad/s}$. A ponta se move com $v = \omega R \approx 0{,}016\ \text{m/s}$, pouco mais de $1\ \text{cm/s}$. Já a ponta de um ponteiro de relógio de torre, de $2\ \text{m}$, tem a mesma $\omega$, mas $v \approx 0{,}21\ \text{m/s}$: a mesma volta em $60\ \text{s}$, mas com um arco muito maior.
:::

:::curiosity A funda de Davi
Uma funda gira a pedra e a solta no instante certo. A pedra sai pela **tangente**, com a velocidade que tinha na borda do círculo. Girar mais rápido (aumentar $\omega$) e usar uma corda mais longa (aumentar $R$) dá mais velocidade de lançamento: $v = \omega R$.
:::
