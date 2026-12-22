---
title: Segunda lei de Newton
---

:::text
## O princípio fundamental da dinâmica

A força resultante sobre um corpo causa nele uma **aceleração** proporcional à força e inversamente proporcional à massa:

$$\boxed{\vec F_R = m\,\vec a}$$

Algumas observações importantes:

- $\vec F_R$ e $\vec a$ têm sempre a **mesma direção e o mesmo sentido**.
- $\vec F_R$ é a **soma vetorial de todas as forças** que atuam sobre o corpo, não só a que "você está aplicando".
- A equação vale para cada eixo: $F_{R,x} = m\,a_x$ e $F_{R,y} = m\,a_y$.
- A unidade da massa no SI é o quilograma; a da aceleração, $\text{m/s}^2$; e a da força, o newton: $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$.
- A primeira lei é um caso particular: se $\vec F_R = \vec 0$, então $\vec a = \vec 0$.

A massa mede a **inércia**: com a mesma força, o corpo de maior massa sofre a menor aceleração.
:::

:::solved_exercise Exercício resolvido 1: aplicação direta
Uma força resultante de $12\ \text{N}$ atua sobre um corpo de $3\ \text{kg}$. Qual é a aceleração? E se a massa fosse o dobro?
---resolution---
$$a = \frac{F_R}{m} = \frac{12}{3} = 4\ \text{m/s}^2$$

Com o dobro da massa ($6\ \text{kg}$), a mesma força produz metade da aceleração:

$$a' = \frac{12}{6} = 2\ \text{m/s}^2$$

**Resposta:** $4\ \text{m/s}^2$ e $2\ \text{m/s}^2$.
:::

:::text
## Gráficos da segunda lei

Como $F_R = m\,a$, os gráficos têm formas características:

- **$a \times F_R$** (massa constante): reta que passa pela origem, de inclinação $\dfrac{1}{m}$. Quanto maior a massa, **menor** a inclinação.
- **$F_R \times a$** (massa constante): reta que passa pela origem, de inclinação $m$. A massa é o coeficiente angular.
- **$a \times m$** (força constante): hipérbole, pois $a = F_R/m$. Dobrar a massa divide a aceleração por dois.

Quando a força varia com o tempo em intervalos de valor constante, a aceleração também é constante em cada intervalo, $a = F_R/m$. A variação de velocidade em cada intervalo é $\Delta v = a\,\Delta t$, e a variação total é a **área sob o gráfico $a \times t$**:

$$\Delta v = \sum a_i\,\Delta t_i$$

Se o gráfico é de $F_R \times t$, a área dá o impulso, $I = m\,\Delta v$.
:::

:::solved_exercise Exercício resolvido 2: força variando por intervalos
Um corpo de $2\ \text{kg}$ parte do repouso sobre uma superfície lisa e sofre uma força resultante horizontal que vale $6\ \text{N}$ de $0$ a $2\ \text{s}$, zero de $2\ \text{s}$ a $5\ \text{s}$ e $-4\ \text{N}$ (sentido contrário) de $5\ \text{s}$ a $6\ \text{s}$. Qual é a velocidade em $t = 6\ \text{s}$?
---resolution---
Aceleração em cada intervalo:

- de $0$ a $2\ \text{s}$: $a = 6/2 = 3\ \text{m/s}^2$, então $\Delta v = 3\cdot 2 = 6\ \text{m/s}$;
- de $2\ \text{s}$ a $5\ \text{s}$: $a = 0$ e a velocidade permanece em $6\ \text{m/s}$ (MRU);
- de $5\ \text{s}$ a $6\ \text{s}$: $a = -4/2 = -2\ \text{m/s}^2$, então $\Delta v = -2\cdot 1 = -2\ \text{m/s}$.

$$v(6) = 0 + 6 + 0 - 2 = 4\ \text{m/s}$$

**Resposta:** $4\ \text{m/s}$, no sentido da primeira força.
:::

:::solved_exercise Exercício resolvido 3: duas forças perpendiculares
Um corpo de $5\ \text{kg}$ sobre uma mesa lisa recebe duas forças horizontais perpendiculares, de $30\ \text{N}$ e $40\ \text{N}$. Qual é o módulo da aceleração?
---resolution---
A resultante é a hipotenusa do triângulo de catetos $30$ e $40$:

$$F_R = \sqrt{30^2 + 40^2} = 50\ \text{N}$$

$$a = \frac{F_R}{m} = \frac{50}{5} = 10\ \text{m/s}^2$$

**Resposta:** $10\ \text{m/s}^2$, na direção da resultante. Atenção: somar $30 + 40$ e dividir por $5$ daria $14\ \text{m/s}^2$, que está errado, pois forças são vetores.
:::

:::solved_exercise Exercício resolvido 4: o que o gráfico revela
O gráfico da aceleração em função da força resultante de um corpo é uma reta que passa pela origem e pelo ponto $(F_R = 10\ \text{N},\ a = 2\ \text{m/s}^2)$. Qual é a massa do corpo? Qual seria a aceleração para $F_R = 35\ \text{N}$?
---resolution---
O coeficiente angular do gráfico $a \times F_R$ é $1/m$:

$$\frac{1}{m} = \frac{2}{10} = 0{,}2\ \text{kg}^{-1} \quad\Rightarrow\quad m = 5\ \text{kg}$$

Para $F_R = 35\ \text{N}$:

$$a = \frac{35}{5} = 7\ \text{m/s}^2$$

**Resposta:** $m = 5\ \text{kg}$ e $a = 7\ \text{m/s}^2$.
:::

:::text
## Dinâmica e cinemática juntas

Quando a força resultante é constante, a aceleração também é, e o movimento é **uniformemente variado**. Use a segunda lei para obter $a$ e as equações do MUV para tudo o mais:

$$v = v_0 + a\,t \qquad \Delta s = v_0\,t + \frac{a\,t^2}{2} \qquad v^2 = v_0^2 + 2\,a\,\Delta s$$

Uma estratégia geral para resolver problemas de dinâmica:

1. Isole o corpo e identifique **todas** as forças que atuam sobre ele (diagrama de corpo livre).
2. Escolha eixos, de preferência com um deles na direção do movimento.
3. Escreva $F_R = m\,a$ em cada eixo. Na direção perpendicular ao movimento, $a = 0$.
4. Resolva o sistema de equações e confira as unidades.
:::

:::solved_exercise Exercício resolvido 5: um carro de brinquedo
Um carrinho de $0{,}5\ \text{kg}$ está em repouso sobre um trilho liso e recebe uma força horizontal constante de $2\ \text{N}$. Qual é a velocidade e o deslocamento após $3\ \text{s}$?
---resolution---
$$a = \frac{F}{m} = \frac{2}{0{,}5} = 4\ \text{m/s}^2$$

$$v = a\,t = 4\cdot 3 = 12\ \text{m/s} \qquad \Delta s = \frac{a\,t^2}{2} = \frac{4\cdot 9}{2} = 18\ \text{m}$$

**Resposta:** $12\ \text{m/s}$ e $18\ \text{m}$.
:::

:::real_world_application Por que um caminhão carregado demora mais para parar
Com a mesma força de frenagem, quanto maior a massa, menor a desaceleração $a = F/m$. Um caminhão carregado com $30$ toneladas precisa de uma distância muito maior para parar do que um carro de $1$ tonelada com freios de força semelhante por tonelada. Por isso as estradas exigem distâncias de segurança maiores para veículos pesados.
:::

:::curiosity O newton e a maçã
Na lenda, Newton formulou a gravitação ao ver uma maçã cair. De fato, uma maçã pequena de $100\ \text{g}$ tem peso de $m\,g = 0{,}1\cdot 10 = 1\ \text{N}$: é a ordem de grandeza da unidade que leva o nome dele.
:::
