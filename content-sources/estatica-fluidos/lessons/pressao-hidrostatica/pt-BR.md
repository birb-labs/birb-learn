---
title: Pressão Hidrostática
---

:::text
## A pressão que o líquido faz por causa do próprio peso

Um líquido em repouso dentro de um recipiente exerce força sobre as paredes e sobre qualquer corpo mergulhado nele. Parte dessa pressão se deve ao **peso do próprio líquido**, e ela aumenta com a profundidade: quanto mais fundo, mais líquido há acima. É a **pressão hidrostática**, e foi ela que você sentiu nos ouvidos ao mergulhar no fundo de uma piscina.

## Deduzindo a fórmula

Imagine uma coluna de líquido de altura $h$ sobre uma área $A$ do fundo de um recipiente. O volume da coluna é $V = A\,h$, e sua massa é $m = \mu\,V = \mu\,A\,h$, em que $\mu$ é a massa específica (densidade) do líquido. O peso da coluna é a força sobre o fundo:

$$F = m\,g = \mu\,A\,h\,g$$

Dividindo pela área:

$$\boxed{p_{hid} = \mu\,g\,h}$$

em que $p_{hid}$ é a pressão hidrostática (Pa), $\mu$ é a massa específica do líquido ($\text{kg/m}^3$), $g$ é a aceleração da gravidade ($\text{m/s}^2$) e $h$ é a profundidade (m), medida a partir da **superfície livre** do líquido.
:::

:::text
## O que a fórmula nos diz

- A pressão **aumenta linearmente com a profundidade**: dobrar a profundidade dobra a pressão.
- Ela **depende da massa específica** do líquido: no mercúrio, que é $13{,}6$ vezes mais denso que a água, a pressão é $13{,}6$ vezes maior, na mesma profundidade.
- Ela **não depende da área** do fundo, nem do **formato** do recipiente: só da profundidade, da densidade do líquido e de $g$. Esse resultado, que surpreende no começo, às vezes é chamado de **paradoxo hidrostático**: recipientes de formatos muito diferentes, mas cheios do mesmo líquido até a mesma altura, têm a mesma pressão no fundo.
- Em pontos **à mesma profundidade** dentro do mesmo líquido, a pressão é a mesma.

Atenção: a força sobre o fundo é a pressão **vezes a área** ($F = p\,A$). A pressão é a mesma, mas a força é maior em um fundo de área maior.
:::

:::solved_exercise Exercício resolvido 1: pressão na água
Qual é a pressão hidrostática a $5\ \text{m}$ de profundidade na água ($\mu = 1000\ \text{kg/m}^3$)? Dado: $g = 10\ \text{m/s}^2$.
---resolution---
$$p_{hid} = \mu\,g\,h = 1000\cdot 10\cdot 5 = 50\,000\ \text{Pa}$$

Isso equivale a cerca de metade de uma atmosfera.

**Resposta:** $5{,}0\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Exercício resolvido 2: a coluna de mercúrio
Calcule a pressão hidrostática exercida por uma coluna de mercúrio ($\mu = 13\,600\ \text{kg/m}^3$) de $76\ \text{cm}$ de altura. Use $g = 10\ \text{m/s}^2$.
---resolution---
Convertendo a altura: $h = 76\ \text{cm} = 0{,}76\ \text{m}$.

$$p_{hid} = 13\,600\cdot 10\cdot 0{,}76 = 103\,360\ \text{Pa} \approx 1{,}03\cdot 10^5\ \text{Pa}$$

Esse valor é muito próximo de $1$ atmosfera, o que não é coincidência: veremos na lição sobre pressão atmosférica que $76\ \text{cmHg}$ é exatamente a pressão atmosférica ao nível do mar.

**Resposta:** aproximadamente $1{,}03\cdot 10^5\ \text{Pa}$.
:::

:::simulator hydrostatic-pressure {"depth":10,"density":1000,"surface":0}
Pressão a uma dada profundidade
Mude a profundidade e a densidade do líquido para ver a pressão da coluna de líquido. Com a pressão na superfície igual a zero, o valor mostrado é a pressão hidrostática pura, $\mu\,g\,h$. Troque o líquido por mercúrio (densidade 13 600) e compare.
:::

:::solved_exercise Exercício resolvido 3: a força no fundo de uma piscina
O fundo de uma piscina está a $2\ \text{m}$ de profundidade e tem área de $50\ \text{m}^2$. Qual é a força exercida pela água sobre o fundo? Considere apenas a pressão da água ($\mu = 1000\ \text{kg/m}^3$; $g = 10\ \text{m/s}^2$).
---resolution---
Pressão no fundo:

$$p = \mu\,g\,h = 1000\cdot 10\cdot 2 = 20\,000\ \text{Pa}$$

Força no fundo:

$$F = p\,A = 20\,000\cdot 50 = 1\,000\,000\ \text{N} = 10^6\ \text{N}$$

Essa força equivale ao peso de $100$ toneladas, que é exatamente o peso da água da piscina ($V = 100\ \text{m}^3$), pois o fundo é plano e as paredes são verticais.

**Resposta:** $10^6\ \text{N}$.
:::

:::real_world_application Barragens e mergulho
As paredes de uma barragem são mais largas na base do que no topo porque a pressão aumenta com a profundidade: a base sofre a maior pressão e a maior força. Pelo mesmo motivo, submarinos e mergulhadores profissionais têm limites de profundidade: a cada $10\ \text{m}$ de água, a pressão aumenta cerca de $1$ atmosfera, e a $100\ \text{m}$ a pressão do líquido já é de aproximadamente $10$ atmosferas.
:::

:::curiosity O paradoxo hidrostático
Imagine três recipientes com formatos muito diferentes (um cilindro, um funil e um vaso com a boca mais larga que o fundo), todos com o mesmo líquido até a mesma altura e com fundos de mesma área. A pressão no fundo é igual nos três, e a força sobre o fundo também. O que muda é o peso total do líquido: no funil aberto para cima o líquido pesa mais do que a força no fundo, porque as paredes inclinadas sustentam parte do peso. O fenômeno é conhecido desde o século XVII e é um bom teste de intuição: a pressão no fundo depende da altura do líquido, não da quantidade dele.
:::
