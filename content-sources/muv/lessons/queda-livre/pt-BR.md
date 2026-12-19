---
title: Queda Livre e Lançamento Vertical
---

:::text
## Um MUV na vertical

Quando se despreza a resistência do ar, todos os corpos próximos à superfície da Terra caem com a **mesma aceleração**, a **aceleração da gravidade** $g \approx 9{,}8\ \text{m/s}^2$ (usaremos $g = 10\ \text{m/s}^2$ nos exercícios, salvo aviso). Essa aceleração aponta sempre para baixo e é constante, logo o movimento vertical é um **MUV**.

- **Queda livre:** o corpo é abandonado (velocidade inicial nula) ou largado.
- **Lançamento vertical:** o corpo é lançado para cima ou para baixo com velocidade inicial $v_0 \neq 0$.

Dois resultados históricos: Galileu mostrou que a massa não influencia o tempo de queda (sem resistência do ar), e Newton explicou por que: o peso é proporcional à massa, e a inércia também.

## As equações

Basta adaptar as equações do MUV, escolhendo um eixo vertical e um sentido positivo. A escolha mais comum é **positivo para cima**, o que dá $a = -g$:

$$v = v_0 - g\,t \qquad h = h_0 + v_0\,t - \frac{g\,t^2}{2} \qquad v^2 = v_0^2 - 2\,g\,(h - h_0)$$

Outra escolha comum é **positivo para baixo**, com $a = +g$ e $y$ medido a partir do ponto de lançamento, adequada a corpos soltos de uma altura:

$$v = v_0 + g\,t \qquad y = v_0\,t + \frac{g\,t^2}{2} \qquad v^2 = v_0^2 + 2\,g\,y$$

Qualquer escolha dá o mesmo resultado físico, desde que os sinais sejam consistentes.

## Queda a partir do repouso

Largado da altura $H$, com $v_0 = 0$ e eixo para baixo:

$$y = \frac{g\,t^2}{2} \qquad v = g\,t \qquad v^2 = 2\,g\,y$$

O tempo e a velocidade ao chegar ao solo:

$$t_{queda} = \sqrt{\frac{2H}{g}} \qquad v_{solo} = \sqrt{2\,g\,H}$$

Com $g = 10\ \text{m/s}^2$, as distâncias percorridas em segundos sucessivos de queda são $5$, $15$, $25$, $35\ \text{m}$..., a sequência de números ímpares multiplicada por $5\ \text{m}$ (a famosa proporção $1 : 3 : 5 : 7$).
:::

:::solved_exercise Exercício resolvido 1: tempo de queda
Uma pedra é abandonada do topo de um prédio de $80\ \text{m}$. Desprezando o ar e adotando $g = 10\ \text{m/s}^2$, calcule o tempo de queda e a velocidade ao atingir o solo.
---resolution---
$$80 = \frac{10\,t^2}{2} = 5\,t^2 \quad\Rightarrow\quad t^2 = 16 \quad\Rightarrow\quad t = 4\ \text{s}$$

$$v = g\,t = 10\cdot 4 = 40\ \text{m/s}$$

Conferência por Torricelli: $v = \sqrt{2\cdot 10\cdot 80} = \sqrt{1600} = 40\ \text{m/s}$.

**Resposta:** $4\ \text{s}$ e $40\ \text{m/s}$ ($144\ \text{km/h}$).
:::

:::text
## Lançamento vertical para cima

Adotando o sentido positivo **para cima** (e $h_0 = 0$ no ponto de lançamento):

$$v = v_0 - g\,t \qquad h = v_0\,t - \frac{g\,t^2}{2}$$

Propriedades essenciais:

- **No ponto mais alto**, a velocidade é **zero**, mas a aceleração continua sendo $g$ para baixo. O tempo de subida é $t_s = \dfrac{v_0}{g}$ e a altura máxima é $H_{máx} = \dfrac{v_0^2}{2g}$.
- A **descida é a imagem da subida**: o tempo de descida até o ponto de lançamento é igual ao de subida, $t_d = t_s$, logo o tempo total de voo é $\dfrac{2v_0}{g}$.
- Em **cada altura**, a velocidade na subida e na descida têm o **mesmo módulo** e sinais opostos. O corpo volta ao ponto de lançamento com velocidade de módulo $v_0$, dirigida para baixo.
- O sinal de $v$ indica o sentido: positivo, subindo; negativo, descendo.

Atenção: a velocidade zero no topo **não** significa que o corpo está em equilíbrio. A aceleração não se anula, e é por isso que ele volta a cair.
:::

:::solved_exercise Exercício resolvido 2: lançamento para cima
Uma bola é lançada verticalmente para cima com $30\ \text{m/s}$ a partir do solo. Adotando $g = 10\ \text{m/s}^2$, determine: a) o tempo de subida; b) a altura máxima; c) a velocidade e a altura em $t = 4\ \text{s}$; d) o tempo total até voltar ao solo.
---resolution---
Eixo para cima, $v_0 = 30\ \text{m/s}$, $a = -10\ \text{m/s}^2$.

**a)** No topo $v = 0$: $0 = 30 - 10\,t_s \Rightarrow t_s = 3\ \text{s}$.

**b)**

$$H_{máx} = \frac{v_0^2}{2g} = \frac{900}{20} = 45\ \text{m}$$

**c)** Em $t = 4\ \text{s}$:

$$v = 30 - 10\cdot 4 = -10\ \text{m/s} \qquad h = 30\cdot 4 - 5\cdot 16 = 120 - 80 = 40\ \text{m}$$

O sinal negativo indica que a bola já está descendo, a $40\ \text{m}$ de altura. Confere com a simetria: em $t = 2\ \text{s}$ (um segundo antes do topo) ela estava na mesma altura, $h = 60 - 20 = 40\ \text{m}$, com $v = +10\ \text{m/s}$.

**d)** $t_{total} = 2\,t_s = 6\ \text{s}$.

**Resposta:** a) $3\ \text{s}$; b) $45\ \text{m}$; c) $-10\ \text{m/s}$ e $40\ \text{m}$; d) $6\ \text{s}$.
:::

:::solved_exercise Exercício resolvido 3: lançamento para baixo
Do alto de uma ponte de $35\ \text{m}$, uma pedra é lançada verticalmente para baixo com $5\ \text{m/s}$. Com $g = 10\ \text{m/s}^2$, quanto tempo ela leva para atingir a água e com que velocidade chega?
---resolution---
Eixo para baixo, $v_0 = 5\ \text{m/s}$, $a = +10\ \text{m/s}^2$:

$$35 = 5\,t + 5\,t^2 \quad\Rightarrow\quad t^2 + t - 7 = 0 \quad\Rightarrow\quad t = \frac{-1 + \sqrt{29}}{2} \approx 2{,}19\ \text{s}$$

Pela equação de Torricelli:

$$v^2 = 5^2 + 2\cdot 10\cdot 35 = 25 + 700 = 725 \quad\Rightarrow\quad v \approx 26{,}9\ \text{m/s}$$

**Resposta:** aproximadamente $2{,}2\ \text{s}$ e $26{,}9\ \text{m/s}$.
:::

:::text
## Estratégias de resolução

1. Escolha um eixo e **mantenha o sentido positivo** em todo o problema. Prefira o eixo no sentido do movimento inicial.
2. Identifique o valor de $a$ com sinal ($-g$ se o eixo for para cima).
3. Para perguntas sem tempo, use Torricelli. Para perguntas com tempo, use as funções horárias.
4. Quando um corpo passa duas vezes pela mesma altura (subindo e descendo), a equação de $h$ terá **duas raízes**. A menor é a subida e a maior é a descida.
5. Se o corpo é lançado de uma altura $H$ e cai ao solo, o solo é $h = 0$. Use $h_0 = H$ na função da posição.
6. Dois corpos lançados e largados juntos (ou abandonados de alturas diferentes) caem com a mesma aceleração: no referencial de um deles, o outro se move em movimento **uniforme**.
:::

:::real_world_application Quanto tempo dura um salto
Um jogador de basquete que salta e fica $0{,}8\ \text{s}$ no ar ($0{,}4\ \text{s}$ subindo) alcança altura $h = \dfrac{g\,t_s^2}{2} = 5\cdot 0{,}16 = 0{,}8\ \text{m}$. Ele sai do chão com $v_0 = g\,t_s = 4\ \text{m/s}$. O tempo de voo depende **apenas** da altura do salto, e a sensação de "flutuar" no topo vem de a velocidade vertical ser pequena naquela região.
:::

:::curiosity A pena e o martelo na Lua
Em 1971, o astronauta David Scott, na missão Apollo 15, soltou ao mesmo tempo um martelo e uma pena na Lua, onde não há atmosfera. Os dois chegaram juntos ao solo, confirmando em vídeo a previsão de Galileu. Na Lua, a aceleração da gravidade é cerca de $1{,}6\ \text{m/s}^2$, aproximadamente um sexto da terrestre, e a queda é bem mais lenta.
:::
