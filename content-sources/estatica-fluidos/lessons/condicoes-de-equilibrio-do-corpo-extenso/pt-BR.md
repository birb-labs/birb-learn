---
title: Condições de Equilíbrio de um Corpo Extenso
---

:::text
## Duas condições, não uma

Para um ponto material, o equilíbrio exige apenas que a resultante das forças seja nula. Um **corpo extenso** pode ter resultante nula e ainda assim girar: pense em uma barra sobre a qual atuam duas forças iguais e opostas aplicadas em pontos diferentes (um binário). Por isso, o equilíbrio de um corpo extenso exige **duas condições simultâneas**:

**1ª condição (equilíbrio de translação):** a resultante das forças é nula.

$$\sum \vec F = \vec 0 \qquad\Longleftrightarrow\qquad \sum F_x = 0 \quad\text{e}\quad \sum F_y = 0$$

**2ª condição (equilíbrio de rotação):** a soma dos torques em relação a **qualquer** ponto é nula.

$$\sum M = 0$$

Se as duas condições valem, o corpo está em repouso (equilíbrio estático) ou apenas em translação uniforme, sem girar ou girando com velocidade angular constante.
:::

:::text
## Como escolher o polo

A segunda condição vale para **qualquer** ponto escolhido como polo, e essa liberdade é uma ferramenta poderosa. O truque é escolher o polo em um ponto por onde passam **forças desconhecidas**: o torque dessas forças em relação a esse ponto é zero (braço nulo), e elas desaparecem da equação.

## Roteiro de resolução

1. Faça o diagrama com **todas** as forças: pesos (aplicados no centro de gravidade), normais, trações, reações de articulações.
2. Escolha um polo estratégico (por exemplo, o ponto de apoio de uma incógnita).
3. Escreva $\sum M = 0$ e resolva para uma incógnita.
4. Escreva $\sum F_x = 0$ e $\sum F_y = 0$ para achar as demais.
:::

:::solved_exercise Exercício resolvido 1: a gangorra
Em uma gangorra de massa desprezível, uma criança de $30\ \text{kg}$ senta a $2{,}0\ \text{m}$ do apoio. A que distância do apoio, do outro lado, deve sentar uma criança de $40\ \text{kg}$ para que a gangorra fique em equilíbrio? Qual é a força que o apoio exerce? Dado: $g = 10\ \text{m/s}^2$.
---resolution---
Os pesos são $P_1 = 300\ \text{N}$ e $P_2 = 400\ \text{N}$. Tomando o apoio como polo, a normal do apoio não produz torque. Equilíbrio de rotação:

$$P_1\cdot 2{,}0 = P_2\cdot x \quad\Rightarrow\quad 300\cdot 2{,}0 = 400\cdot x \quad\Rightarrow\quad x = 1{,}5\ \text{m}$$

Equilíbrio de translação: o apoio sustenta os dois pesos:

$$N = P_1 + P_2 = 300 + 400 = 700\ \text{N}$$

**Resposta:** $1{,}5\ \text{m}$ do apoio; o apoio exerce $700\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 2: viga apoiada nas extremidades
Uma viga homogênea horizontal de $6\ \text{m}$ e peso $300\ \text{N}$ está apoiada em suas duas extremidades, $A$ e $B$. Uma carga de $150\ \text{N}$ é colocada a $2\ \text{m}$ da extremidade $A$. Determine as forças de reação nos apoios.
---resolution---
O peso da viga atua no seu centro, a $3\ \text{m}$ de $A$. Tomando $A$ como polo (a reação $N_A$ some da equação dos torques) e considerando positivo o sentido anti-horário, a reação $N_B$ (para cima, a $6\ \text{m}$) é a única força que gira a viga nesse sentido:

$$N_B\cdot 6 - 300\cdot 3 - 150\cdot 2 = 0 \quad\Rightarrow\quad 6\,N_B = 900 + 300 = 1200 \quad\Rightarrow\quad N_B = 200\ \text{N}$$

Equilíbrio de translação na vertical:

$$N_A + N_B = 300 + 150 \quad\Rightarrow\quad N_A = 450 - 200 = 250\ \text{N}$$

**Resposta:** $N_A = 250\ \text{N}$ e $N_B = 200\ \text{N}$. O apoio mais próximo da carga sustenta mais peso, como esperado.
:::

:::simulator torque-lever {"force":50,"arm":0.4,"angle":90,"loadForce":20,"loadArm":1}
Equilíbrio de rotação em uma barra
Ajuste a força aplicada e a carga até que o torque resultante seja nulo, que é a segunda condição de equilíbrio. Repare que mais de uma combinação de valores leva ao equilíbrio: o que importa é que os torques se compensem.
:::

:::solved_exercise Exercício resolvido 3: barra articulada na parede
Uma barra homogênea horizontal, de $2\ \text{m}$ e peso $100\ \text{N}$, está presa à parede por uma articulação (dobradiça) em uma extremidade. Na outra extremidade, um cabo preso à parede, acima da articulação, forma $30^\circ$ com a barra e a mantém na horizontal. Determine a tração no cabo e as componentes da reação da articulação. Dados: $\sin 30^\circ = 0{,}5$ e $\cos 30^\circ \approx 0{,}87$.
---resolution---
Tomamos a articulação como polo: a reação dela não produz torque. O peso atua no centro da barra, a $1\ \text{m}$ da articulação. Só a componente **vertical** da tração, $T\sin 30^\circ$, tem torque (a componente horizontal passa pelo polo):

$$T\sin 30^\circ\cdot 2 = 100\cdot 1 \quad\Rightarrow\quad T\cdot 0{,}5\cdot 2 = 100 \quad\Rightarrow\quad T = 100\ \text{N}$$

Equilíbrio horizontal: a componente horizontal da tração, $T\cos 30^\circ \approx 87\ \text{N}$, que puxa a barra para a parede, é equilibrada pela componente horizontal da reação, que aponta para fora da parede:

$$R_x = T\cos 30^\circ \approx 87\ \text{N}$$

Equilíbrio vertical: a componente vertical da tração, $T\sin 30^\circ = 50\ \text{N}$, sustenta metade do peso, e a articulação sustenta o resto:

$$R_y + 50 = 100 \quad\Rightarrow\quad R_y = 50\ \text{N}$$

**Resposta:** $T = 100\ \text{N}$, $R_x \approx 87\ \text{N}$ e $R_y = 50\ \text{N}$.
:::

:::real_world_application Guindastes, pontes e prateleiras
Todo projeto de estrutura aplica as duas condições de equilíbrio. Um guindaste usa um contrapeso para que o torque da carga içada seja compensado, impedindo o tombamento. Em uma ponte, cada pilar é dimensionado para suportar a reação calculada exatamente como na viga do Exercício 2. E em uma simples prateleira presa por duas mãos-francesas, a mão-francesa inclinada trabalha sob tração para equilibrar o torque do peso dos objetos apoiados.
:::

:::curiosity Qualquer ponto serve, mas alguns facilitam
Um fato que surpreende no começo: a condição $\sum M = 0$ vale para **qualquer** polo, mesmo que o ponto escolhido esteja fora do corpo. Se o corpo está em equilíbrio, a soma dos torques é nula em relação a todos os pontos do espaço. Na prática, escolhemos o polo que elimina o maior número de incógnitas. Resolver o Exercício 3 com o polo na outra extremidade, por exemplo, daria o mesmo resultado, só que com muito mais contas.
:::
