---
title: Pressão Atmosférica
---

:::text
## Vivemos no fundo de um oceano de ar

O ar tem massa e, portanto, **peso**. A camada de ar que envolve a Terra, a **atmosfera**, tem dezenas de quilômetros de espessura, e seu peso exerce uma pressão sobre tudo o que está na superfície: a **pressão atmosférica**. Não a sentimos no dia a dia porque nosso corpo está em equilíbrio com ela, já que a pressão dentro de nós é a mesma que a de fora. Mas ela é grande: ao nível do mar vale cerca de $10^5\ \text{Pa}$, o que equivale a aproximadamente $10$ toneladas de ar sobre cada metro quadrado.

Há duas diferenças importantes em relação aos líquidos:

- o ar é **compressível**: sua densidade diminui com a altitude, então a pressão não diminui linearmente com a altura;
- a atmosfera **não tem uma superfície livre** bem definida, então não se usa $\mu\,g\,h$ com uma densidade constante para calcular a pressão em grandes alturas.

De modo geral, a pressão atmosférica **diminui com a altitude**: em Brasília ($\approx 1100\ \text{m}$) ela é um pouco menor que no litoral, e no cume do Everest ($\approx 8850\ \text{m}$) vale cerca de um terço do valor ao nível do mar.
:::

:::text
## A experiência de Torricelli

Em 1643, o físico italiano **Evangelista Torricelli** mediu a pressão atmosférica com um experimento simples:

1. Encheu de mercúrio um tubo de vidro com cerca de $1\ \text{m}$ de comprimento, fechado em uma ponta.
2. Tampou a ponta aberta com o dedo, virou o tubo e mergulhou essa ponta em uma cuba também com mercúrio.
3. Ao soltar o dedo, a coluna desceu um pouco e **estabilizou** a cerca de $76\ \text{cm}$ acima do nível da cuba, deixando um espaço vazio (o vácuo de Torricelli) acima do mercúrio.

O que sustenta a coluna é a **pressão atmosférica** que atua sobre a superfície do mercúrio da cuba. Pela lei de Stevin, a pressão na base da coluna (no nível da cuba) é a pressão atmosférica, que equilibra a pressão da coluna de mercúrio, pois no topo há vácuo:

$$p_{atm} = \mu_{Hg}\,g\,h$$

Ao nível do mar e a $0\ ^\circ\text{C}$, $h = 76\ \text{cm}$, daí as equivalências:

$$1\ \text{atm} = 76\ \text{cmHg} = 760\ \text{mmHg} \approx 1{,}01\cdot 10^5\ \text{Pa}$$

Esse aparelho é o **barômetro de mercúrio**. A altura da coluna **não depende** da inclinação do tubo, do seu diâmetro ou da quantidade de mercúrio na cuba: depende apenas da pressão atmosférica, da densidade do líquido e de $g$.
:::

:::solved_exercise Exercício resolvido 1: um barômetro de água
Se Torricelli tivesse usado **água** em vez de mercúrio, qual seria a altura da coluna ao nível do mar? Considere $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, $\mu_{agua} = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---resolution---
$$p_{atm} = \mu\,g\,h \quad\Rightarrow\quad h = \frac{p_{atm}}{\mu\,g} = \frac{1{,}0\cdot 10^5}{1000\cdot 10} = 10\ \text{m}$$

Uma coluna de $10\ \text{m}$ seria impraticável, e essa é uma das razões de Torricelli ter escolhido o mercúrio, que é $13{,}6$ vezes mais denso e leva a uma coluna de menos de $1\ \text{m}$.

**Resposta:** $10\ \text{m}$ de altura.
:::

:::solved_exercise Exercício resolvido 2: pressão em uma montanha
Em uma montanha, um barômetro de mercúrio indica $60\ \text{cmHg}$. Qual é a pressão atmosférica em atmosferas e em pascals? Use $1\ \text{atm} = 76\ \text{cmHg} \approx 1{,}0\cdot 10^5\ \text{Pa}$.
---resolution---
Por regra de três:

$$p = \frac{60}{76}\ \text{atm} \approx 0{,}79\ \text{atm}$$

Em pascals:

$$p \approx 0{,}79\cdot 1{,}0\cdot 10^5 \approx 7{,}9\cdot 10^4\ \text{Pa}$$

**Resposta:** aproximadamente $0{,}79\ \text{atm}$, ou $7{,}9\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Exercício resolvido 3: a pressão total sob a água
Qual é a pressão absoluta em um ponto a $20\ \text{m}$ de profundidade em um lago ao nível do mar? Dê a resposta em atmosferas. Use $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---resolution---
A pressão da água é $\mu\,g\,h = 1000\cdot 10\cdot 20 = 2{,}0\cdot 10^5\ \text{Pa}$, ou seja, $2\ \text{atm}$. Somando a atmosfera:

$$p = 1{,}0\cdot 10^5 + 2{,}0\cdot 10^5 = 3{,}0\cdot 10^5\ \text{Pa} = 3\ \text{atm}$$

Regra prática: a cada $10\ \text{m}$ de profundidade na água, a pressão aumenta $1$ atmosfera.

**Resposta:** $3\ \text{atm}$.
:::

:::real_world_application Ventosas, canudos e aviões
Uma ventosa gruda na parede porque o ar é retirado de baixo dela, e a pressão atmosférica de fora a pressiona contra a superfície. Ao beber com um canudo, você reduz a pressão dentro do canudo, e a pressão atmosférica sobre o líquido do copo o empurra para dentro do canudo, até a sua boca. Nos aviões, a cabine é pressurizada porque, a $10\,000\ \text{m}$ de altitude, a pressão externa é muito baixa para o corpo humano.
:::

:::curiosity Os hemisférios de Magdeburgo
Em 1654, o alemão **Otto von Guericke** uniu dois hemisférios de bronze, retirou o ar do interior e mostrou que duas equipes de cavalos puxando em sentidos opostos não conseguiam separá-los. O que os mantinha unidos era a pressão atmosférica empurrando por fora, sem o contraponto do ar de dentro. Réplicas dos hemisférios continuam sendo usadas em demonstrações para mostrar o poder da pressão do ar.
:::
