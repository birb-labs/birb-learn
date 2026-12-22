---
title: Aceleração Centrípeta
---

:::text
## Mudar de direção também é acelerar

Na lição de MCU vimos que, mesmo com módulo constante, a velocidade vetorial muda de direção o tempo todo. Se há variação de velocidade vetorial, há **aceleração**. No MCU ela:

- **não** altera o módulo da velocidade (a componente tangencial é nula);
- altera apenas a **direção** de $\vec v$;
- é sempre **perpendicular** à velocidade e aponta para o **centro** da circunferência.

Por isso, ela se chama **aceleração centrípeta** ("que busca o centro"), representada por $\vec a_c$ (ou $\vec a_{cp}$).

Em uma curva fechada, o vetor velocidade gira junto com o corpo. Se o corpo "se solta" da trajetória, o movimento seria retilíneo. Só a aceleração apontando para o centro "dobra" a trajetória.
:::

:::text
## O módulo da aceleração centrípeta

O módulo da aceleração centrípeta é:

$$\boxed{a_c = \frac{v^2}{R} = \omega^2 R = \omega\,v}$$

A primeira forma vem de uma dedução geométrica da variação do vetor velocidade; as demais são obtidas usando $v = \omega R$. A unidade é $\text{m/s}^2$.

Observações importantes:

- $a_c$ é **proporcional a $v^2$** para $R$ fixo: dobrando a velocidade, a aceleração centrípeta **quadruplica**.
- $a_c$ é **inversamente proporcional a $R$** para $v$ fixo: curvas mais fechadas (raio menor) exigem maior aceleração centrípeta.
- Para $\omega$ fixo (corpo rígido girando), $a_c$ é **proporcional a $R$**: pontos mais afastados do eixo têm maior aceleração centrípeta.
- A aceleração centrípeta tem módulo constante no MCU, mas sua direção varia: o vetor $\vec a_c$ **não** é constante.
:::

:::solved_exercise Exercício resolvido 1: carro em uma curva
Um carro faz uma curva circular de raio $50\ \text{m}$ com velocidade constante de $20\ \text{m/s}$. Qual é o módulo da sua aceleração centrípeta?
---resolution---
$$a_c = \frac{v^2}{R} = \frac{20^2}{50} = \frac{400}{50} = 8\ \text{m/s}^2$$

**Resposta:** $8\ \text{m/s}^2$, apontando para o centro da curva.
:::

:::solved_exercise Exercício resolvido 2: uma pedra em uma corda
Uma pedra presa a uma corda de $0{,}5\ \text{m}$ gira em um círculo horizontal com frequência de $2\ \text{Hz}$. Calcule a aceleração centrípeta. Use $\pi = 3$.
---resolution---
$$\omega = 2\pi f = 2\cdot 3\cdot 2 = 12\ \text{rad/s}$$

$$a_c = \omega^2 R = 12^2\cdot 0{,}5 = 144\cdot 0{,}5 = 72\ \text{m/s}^2$$

**Resposta:** $72\ \text{m/s}^2$.
:::

:::text
## Aceleração centrípeta e força centrípeta

Pela segunda lei de Newton, se existe aceleração, existe uma força resultante com a mesma direção e o mesmo sentido. A resultante que produz $a_c$ é chamada **força centrípeta**:

$$F_{cp} = m\,a_c = \frac{m\,v^2}{R} = m\,\omega^2 R$$

Atenção: a força centrípeta **não** é um novo tipo de força. É o nome dado à **resultante** das forças na direção do raio, apontando para o centro. Pode ser a tração de um fio, o atrito entre o pneu e o asfalto, a normal, o peso, a gravidade (para um satélite), ou uma combinação delas.

Esse assunto é desenvolvido na lição **Dinâmica do movimento circular**.
:::

:::solved_exercise Exercício resolvido 3: quando o raio muda
Uma partícula descreve MCU com velocidade $v$ e raio $R$. Se a velocidade dobra e o raio permanece o mesmo, o que acontece com a aceleração centrípeta? E se, com $v$ fixa, o raio dobra?
---resolution---
Com $a_c = v^2/R$:

- $v \to 2v$: $a_c' = \dfrac{(2v)^2}{R} = 4\cdot\dfrac{v^2}{R} = 4a_c$.
- $R \to 2R$: $a_c' = \dfrac{v^2}{2R} = \dfrac{a_c}{2}$.

**Resposta:** a aceleração centrípeta quadruplica no primeiro caso e cai pela metade no segundo.
:::

:::text
## Satélites e a aceleração da gravidade

Um satélite em órbita circular de raio $R$ está em MCU (aproximadamente). A única força relevante é a atração gravitacional, que é a força centrípeta. A aceleração centrípeta do satélite é, então, a própria aceleração da gravidade naquela altitude:

$$a_c = g_{orb} = \frac{v^2}{R}$$

Perto da superfície da Terra, $g \approx 10\ \text{m/s}^2$. Para um satélite em órbita baixa, $R \approx 6{,}4\cdot 10^6\ \text{m}$, isso leva a $v = \sqrt{g R} \approx 8\ \text{km/s}$. Quanto mais alta a órbita, menor $g_{orb}$ e menor a velocidade necessária.
:::

:::solved_exercise Exercício resolvido 4: uma órbita rasante
Qual deve ser a velocidade de um satélite em órbita circular rasante à Terra, de raio $R = 6{,}4\cdot 10^6\ \text{m}$, sendo $g = 10\ \text{m/s}^2$?
---resolution---
A aceleração centrípeta é a aceleração da gravidade:

$$\frac{v^2}{R} = g \quad\Rightarrow\quad v = \sqrt{g R} = \sqrt{10\cdot 6{,}4\cdot 10^6} = \sqrt{64\cdot 10^6} = 8\cdot 10^3\ \text{m/s}$$

**Resposta:** $8\ \text{km/s}$, ou cerca de $28\,800\ \text{km/h}$.
:::

:::real_world_application Centrífugas e a "gravidade artificial"
Uma centrífuga de laboratório gira a milhares de rpm. Com $\omega$ alto e $R$ de alguns centímetros, a aceleração centrípeta $a_c = \omega^2 R$ chega a milhares de vezes $g$. Isso "empurra" as partículas mais densas para o fundo do tubo muito mais rápido do que a gravidade faria, separando o sangue em plasma e células, por exemplo. A mesma ideia permite imaginar estações espaciais girando para criar uma "gravidade" artificial.
:::

:::curiosity Pilotos e a aceleração centrípeta
Um piloto de caça em uma curva fechada pode sentir uma aceleração centrípeta de $9g$, quase $90\ \text{m/s}^2$. Nessa situação, o sangue tende a se acumular nas pernas e o piloto pode desmaiar. Por isso eles usam trajes que apertam as pernas e treinam em centrífugas gigantes.
:::
