---
title: Teorema do Impulso
---

:::text
## A ligação entre força e movimento

Na lição de quantidade de movimento, vimos que $\vec F_R = \Delta\vec Q/\Delta t$. Multiplicando os dois lados por $\Delta t$, aparece uma relação direta entre o impulso e a variação do movimento:

$$\boxed{\vec I_R = \Delta\vec Q = \vec Q_f - \vec Q_i}$$

> O **impulso da força resultante** sobre um corpo é igual à **variação da quantidade de movimento** desse corpo.

Esse é o **teorema do impulso**. Para uma massa constante:

$$\vec F_R\cdot\Delta t = m\,\vec v_f - m\,\vec v_i = m\,(\vec v_f - \vec v_i)$$

É o análogo do teorema da energia cinética ($W_R = \Delta E_c$), mas para o **tempo**: aquele relaciona a força, a distância e a energia, e este relaciona a força, o tempo e a quantidade de movimento.

**Atenção aos sinais.** A variação $\Delta\vec Q$ é a diferença entre vetores. Em uma dimensão, escolha um sentido positivo antes de começar: se a bola chega a $10\ \text{m/s}$ para a esquerda e sai a $20\ \text{m/s}$ para a direita, e a direita é positiva, então $v_i = -10$ e $v_f = +20$, e $\Delta v = 30\ \text{m/s}$, não $10$.
:::

:::solved_exercise Exercício resolvido 1: o chute na bola
Uma bola de $0{,}50\ \text{kg}$ chega a um jogador com velocidade de $10\ \text{m/s}$ e é chutada de volta, saindo com $20\ \text{m/s}$ em sentido oposto. O contato dura $0{,}020\ \text{s}$. Determine o impulso e a força média sobre a bola.
---resolution---
Adotando o sentido de saída como positivo, $v_i = -10\ \text{m/s}$ e $v_f = +20\ \text{m/s}$.

$$I = \Delta Q = m\,(v_f - v_i) = 0{,}50\cdot\big(20 - (-10)\big) = 0{,}50\cdot 30 = 15\ \text{N}\cdot\text{s}$$

A força média:

$$F_m = \frac{I}{\Delta t} = \frac{15}{0{,}020} = 750\ \text{N}$$

**Resposta:** $I = 15\ \text{N}\cdot\text{s}$ e $F_m = 750\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 2: freando um carro
Um carro de $1000\ \text{kg}$ a $20\ \text{m/s}$ é freado até parar em $2{,}0\ \text{s}$. Qual é a força resultante média sobre ele?
---resolution---
$$I = \Delta Q = m\,(v_f - v_i) = 1000\cdot(0 - 20) = -20\,000\ \text{N}\cdot\text{s}$$

$$F_m = \frac{I}{\Delta t} = \frac{-20\,000}{2{,}0} = -10\,000\ \text{N}$$

O sinal negativo indica que a força é oposta ao movimento. Seu módulo é $10\,000\ \text{N}$, equivalente ao peso de uma massa de uma tonelada.

**Resposta:** $10\,000\ \text{N}$ contra o movimento.
:::

:::solved_exercise Exercício resolvido 3: o gráfico da força
Uma força atua sobre um corpo de $2{,}0\ \text{kg}$, inicialmente em repouso, de acordo com o gráfico $F \times t$: constante e igual a $8\ \text{N}$ de $0$ a $3\ \text{s}$, e nula depois. Qual é a velocidade do corpo após $3\ \text{s}$?
---resolution---
O impulso é a área do retângulo sob o gráfico:

$$I = 8\cdot 3 = 24\ \text{N}\cdot\text{s}$$

Pelo teorema do impulso, com $v_i = 0$:

$$I = m\,(v_f - 0) \quad\Rightarrow\quad v_f = \frac{I}{m} = \frac{24}{2{,}0} = 12\ \text{m/s}$$

Conferência com a segunda lei: $a = F/m = 8/2 = 4\ \text{m/s}^2$ e $v = a\,t = 4\cdot 3 = 12\ \text{m/s}$.

**Resposta:** $12\ \text{m/s}$.
:::

:::text
## Por que o airbag e o cinto de segurança salvam vidas

O teorema do impulso explica um princípio fundamental de segurança. Em uma colisão, o corpo do ocupante precisa passar da velocidade do carro até zero. A variação de quantidade de movimento $\Delta Q$ é fixa. Como $F_m = \Delta Q/\Delta t$, a força média é **inversamente proporcional** ao tempo de parada.

- Sem proteção, o corpo bate contra o painel e para em milésimos de segundo: $\Delta t$ minúsculo, força enorme.
- Com o **airbag** e o **cinto**, a desaceleração acontece ao longo de um intervalo maior: o mesmo $\Delta Q$ com $\Delta t$ maior significa uma força média bem menor.

A regra geral é: para um mesmo $\Delta Q$, **aumentar o tempo de contato reduz a força**.
:::

:::solved_exercise Exercício resolvido 4: o efeito do airbag
Um ocupante de $70\ \text{kg}$ viaja a $15\ \text{m/s}$ e para em uma colisão. Compare a força média se ele parar em $0{,}010\ \text{s}$ (contra o painel) e em $0{,}10\ \text{s}$ (com airbag).
---resolution---
A variação de quantidade de movimento é a mesma nos dois casos:

$$|\Delta Q| = m\,v = 70\cdot 15 = 1050\ \text{kg}\cdot\text{m/s}$$

Contra o painel:

$$F_m = \frac{1050}{0{,}010} = 105\,000\ \text{N}$$

Com airbag:

$$F_m = \frac{1050}{0{,}10} = 10\,500\ \text{N}$$

**Resposta:** $1{,}05\cdot 10^5\ \text{N}$ contra o painel e $1{,}05\cdot 10^4\ \text{N}$ com o airbag, uma força $10$ vezes menor, porque o tempo de parada é $10$ vezes maior.
:::

:::real_world_application Dobrar os joelhos ao cair
Ao pular de uma pequena altura, dobramos os joelhos ao tocar o chão. O corpo precisa perder uma quantidade de movimento fixa (a que ganhou na queda). Ao dobrar os joelhos, aumentamos o tempo de parada e reduzimos a força média nas articulações e nos ossos. Pelo mesmo motivo, colchões de queda, redes de proteção de acrobatas e o piso emborrachado dos parques infantis funcionam: eles aumentam $\Delta t$ para diminuir $F$.
:::

:::curiosity Por que um ovo cru não quebra em um lençol
Se você jogar um ovo cru contra uma parede, ele quebra. Mas se o jogar contra um lençol esticado e frouxo, ele pode parar sem quebrar. O ovo perde a mesma quantidade de movimento nos dois casos, mas o lençol cede e prolonga o tempo da parada, reduzindo a força média sobre a casca. É o airbag da cozinha.
:::
