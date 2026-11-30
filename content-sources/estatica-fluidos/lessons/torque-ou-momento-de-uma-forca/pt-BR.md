---
title: Torque ou Momento de uma Força
---

:::text
## Por que a porta abre mais fácil na maçaneta

Se você tentar abrir uma porta empurrando-a perto das dobradiças, vai precisar de muita força. Empurrando na maçaneta, longe das dobradiças, quase não faz esforço. A força é a mesma em natureza, mas o **efeito de girar** o corpo é diferente. Esse efeito de rotação é medido pelo **torque**, também chamado de **momento de uma força**.

Até aqui, tratamos os corpos como pontos materiais: para eles, basta que a resultante seja nula. Um **corpo extenso**, porém, tem dimensões que importam. Ele pode ter resultante nula e ainda assim **girar**, porque as forças atuam em pontos diferentes. Para estudar a rotação, precisamos de uma nova grandeza.
:::

:::text
## Definição de torque

O torque de uma força $\vec F$ em relação a um ponto $O$ (o **polo**, ou eixo de rotação) é:

$$M = F\cdot d$$

em que $d$ é o **braço da força**: a menor distância entre o polo e a **linha de ação** da força, medida perpendicularmente a ela.

Se a força forma um ângulo $\theta$ com a reta que une o polo ao ponto de aplicação e $r$ é essa distância:

$$M = F\cdot r\cdot\sin\theta$$

Casos importantes:

- $\theta = 90^\circ$: a força é perpendicular à barra, e o torque é máximo: $M = F\,r$;
- $\theta = 0^\circ$ ou $180^\circ$: a linha de ação passa pelo polo, o braço é nulo e o torque é **zero**.

A unidade no SI é o **newton-metro** ($\text{N}\cdot\text{m}$). Apesar de ser dimensionalmente igual ao joule, o torque **não é energia**: usamos $\text{N}\cdot\text{m}$ justamente para não confundir.

**Sinal do torque.** Por convenção, torques que tendem a girar o corpo no sentido **anti-horário** são positivos, e os de sentido **horário** são negativos. O torque resultante é a **soma algébrica** dos torques de cada força.
:::

:::solved_exercise Exercício resolvido 1: chave de roda
Para soltar uma porca, uma pessoa aplica uma força de $100\ \text{N}$, perpendicular ao cabo de uma chave, a $0{,}30\ \text{m}$ do eixo da porca. (a) Qual é o torque aplicado? (b) Qual seria o torque se a mesma força formasse $30^\circ$ com o cabo?
---resolution---
**(a)** A força é perpendicular ao cabo, então o braço é o próprio comprimento:

$$M = F\cdot d = 100\cdot 0{,}30 = 30\ \text{N}\cdot\text{m}$$

**(b)** Com $\theta = 30^\circ$ entre a força e o cabo:

$$M = F\,r\sin\theta = 100\cdot 0{,}30\cdot 0{,}5 = 15\ \text{N}\cdot\text{m}$$

**Resposta:** (a) $30\ \text{N}\cdot\text{m}$; (b) $15\ \text{N}\cdot\text{m}$. Inclinar a força reduziu o torque à metade.
:::

:::simulator torque-lever {"force":20,"arm":0.5,"angle":90,"loadForce":10,"loadArm":1}
Torque de uma força sobre uma barra
A barra gira em torno do apoio central. A força aplicada produz um torque anti-horário, e a carga do outro lado, um torque horário. Varie a força, o braço e o ângulo, e observe como o torque da força muda com o seno do ângulo.
:::

:::solved_exercise Exercício resolvido 2: o poder do braço de alavanca
Para abrir uma porta, é preciso um torque de $18\ \text{N}\cdot\text{m}$ em relação às dobradiças. Que força perpendicular é necessária se ela for aplicada (a) na maçaneta, a $0{,}90\ \text{m}$ das dobradiças, e (b) a $0{,}10\ \text{m}$ das dobradiças?
---resolution---
Em ambos os casos, $M = F\cdot d$, logo $F = M/d$.

**(a)** $F = \dfrac{18}{0{,}90} = 20\ \text{N}$

**(b)** $F = \dfrac{18}{0{,}10} = 180\ \text{N}$

**Resposta:** $20\ \text{N}$ na maçaneta e $180\ \text{N}$ perto das dobradiças: nove vezes mais, porque o braço é nove vezes menor.
:::

:::text
## Torque resultante e binário

Quando várias forças atuam sobre um corpo, o torque resultante em relação a um polo é a soma algébrica:

$$M_R = M_1 + M_2 + M_3 + \dots$$

Um caso especial é o **binário**: duas forças de mesmo módulo, mesma direção e **sentidos opostos**, aplicadas em pontos diferentes. A resultante das forças é nula, mas elas produzem torque. É o que fazemos ao girar o volante de um carro com as duas mãos ou ao abrir uma torneira: o corpo gira sem ser empurrado para nenhum lado. Para duas forças de módulo $F$ separadas por uma distância $d$, o torque do binário vale $M = F\,d$, e é o mesmo em relação a qualquer polo.
:::

:::solved_exercise Exercício resolvido 3: torque de várias forças
Uma barra está presa por um eixo no ponto $O$. Uma força de $20\ \text{N}$, perpendicular à barra, atua a $0{,}5\ \text{m}$ de $O$ e tende a girá-la no sentido anti-horário. Outra força, de $10\ \text{N}$, também perpendicular à barra, atua a $1{,}5\ \text{m}$ de $O$ no sentido horário. Qual é o torque resultante em relação a $O$ e para que lado a barra tende a girar?
---resolution---
Convencionando anti-horário como positivo:

$$M_1 = +20\cdot 0{,}5 = +10\ \text{N}\cdot\text{m}$$

$$M_2 = -10\cdot 1{,}5 = -15\ \text{N}\cdot\text{m}$$

$$M_R = 10 - 15 = -5\ \text{N}\cdot\text{m}$$

O sinal negativo indica sentido horário.

**Resposta:** $5\ \text{N}\cdot\text{m}$ no sentido horário: a barra tende a girar no sentido horário.
:::

:::real_world_application Ferramentas com cabo longo
Chaves de roda, chaves de boca e pés de cabra têm cabos longos de propósito: quanto maior o braço, menor a força necessária para produzir o mesmo torque. Mecânicos às vezes encaixam um cano no cabo da chave para soltar uma porca emperrada: ao aumentar o braço, o mesmo esforço produz um torque muito maior. O mesmo vale para os pedais de bicicleta, as manivelas e as maçanetas posicionadas no lado oposto às dobradiças.
:::

:::curiosity Dê-me um ponto de apoio
Atribui-se a Arquimedes de Siracusa a frase "dê-me um ponto de apoio e moverei o mundo". Exageros à parte, ela resume o princípio do torque: com um braço suficientemente longo, uma força pequena produz um torque enorme. Na prática, para mover a Terra com uma alavanca seria preciso um braço de comprimento astronômico e um deslocamento que levaria uma eternidade, mas a ideia por trás da frase é a que usamos todos os dias em tesouras, torneiras e martelos.
:::
