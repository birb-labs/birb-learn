---
title: Aplicações da Lei de Stevin
---

:::text
## Duas ideias para resolver quase tudo

A lei de Stevin, $p = p_0 + \mu\,g\,h$, resolve muitos problemas práticos com duas ideias simples:

1. **Mesma horizontal, mesmo líquido, mesma pressão.** Dentro de um único líquido contínuo, dois pontos no mesmo nível têm a mesma pressão.
2. **A pressão aumenta ao descer e diminui ao subir**, na razão $\mu\,g$ por metro de desnível.

Vamos aplicá-las a três situações clássicas: o tubo em U com dois líquidos, o manômetro e o abastecimento de água.
:::

:::text
## Tubo em U com dois líquidos que não se misturam

Colocamos em um tubo em U dois líquidos **imiscíveis** (que não se misturam), como água e óleo. Em equilíbrio, o líquido mais denso fica por baixo. Para relacionar as alturas, escolhemos um ponto da **superfície de separação** entre os líquidos em um ramo e o ponto **no mesmo nível**, mas no outro ramo, dentro do **mesmo líquido** de baixo. Os dois pontos têm a mesma pressão.

Se $h_1$ é a altura da coluna do líquido $1$ acima desse nível e $h_2$ a do líquido $2$, e os dois ramos estão abertos para a atmosfera:

$$p_0 + \mu_1\,g\,h_1 = p_0 + \mu_2\,g\,h_2 \quad\Rightarrow\quad \mu_1\,h_1 = \mu_2\,h_2$$

As alturas das colunas são **inversamente proporcionais** às massas específicas: o líquido menos denso forma a coluna mais alta.
:::

:::solved_exercise Exercício resolvido 1: a densidade de um óleo
Em um tubo em U aberto, há água ($\mu = 1000\ \text{kg/m}^3$) e óleo, que não se misturam. No nível da superfície de separação, a coluna de água do outro ramo tem $20\ \text{cm}$ de altura, e a coluna de óleo tem $25\ \text{cm}$. Qual é a massa específica do óleo?
---resolution---
Igualando as pressões no nível da superfície de separação:

$$\mu_{agua}\,h_{agua} = \mu_{oleo}\,h_{oleo} \quad\Rightarrow\quad 1000\cdot 20 = \mu_{oleo}\cdot 25$$

$$\mu_{oleo} = \frac{20\,000}{25} = 800\ \text{kg/m}^3$$

Podemos deixar as alturas em centímetros, porque aparecem nos dois lados da equação.

**Resposta:** $800\ \text{kg/m}^3$.
:::

:::text
## Manômetro de tubo aberto

O **manômetro** é um instrumento que mede a pressão de um gás dentro de um recipiente. Em sua versão mais simples, é um tubo em U com um líquido (água, óleo ou mercúrio), com um ramo ligado ao gás e o outro aberto para a atmosfera.

Se o líquido está **mais alto** no ramo aberto, em uma diferença de nível $h$, a pressão do gás é maior que a atmosférica:

$$p_{gas} = p_{atm} + \mu\,g\,h$$

Se estiver mais alto no ramo do gás, a pressão do gás é menor: $p_{gas} = p_{atm} - \mu\,g\,h$. A diferença $p_{gas} - p_{atm}$ é a pressão **manométrica** do gás.
:::

:::solved_exercise Exercício resolvido 2: medindo a pressão de um gás
Um manômetro de tubo em U aberto contém água. Um ramo está ligado a um recipiente com gás, e o nível da água no ramo aberto está $0{,}50\ \text{m}$ **acima** do nível no ramo do gás. Sendo $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, qual é a pressão do gás? Use $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---resolution---
O nível está mais alto no ramo aberto, então o gás tem pressão **maior** que a atmosfera:

$$p_{gas} = p_{atm} + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 0{,}50 = 1{,}0\cdot 10^5 + 5{,}0\cdot 10^3 = 1{,}05\cdot 10^5\ \text{Pa}$$

**Resposta:** $1{,}05\cdot 10^5\ \text{Pa}$.
:::

:::solved_exercise Exercício resolvido 3: manômetro de mercúrio
Um manômetro com mercúrio ($\mu = 13\,600\ \text{kg/m}^3$) indica um desnível de $10\ \text{cm}$ entre os dois ramos. Qual é a pressão manométrica correspondente? Use $g = 10\ \text{m/s}^2$.
---resolution---
Convertendo: $h = 10\ \text{cm} = 0{,}10\ \text{m}$.

$$p_{man} = \mu\,g\,h = 13\,600\cdot 10\cdot 0{,}10 = 13\,600\ \text{Pa}$$

Como o mercúrio é muito denso, um desnível de poucos centímetros mede pressões consideráveis. É por isso que ele é usado em manômetros de alta sensibilidade e, tradicionalmente, na medida da pressão arterial (em mmHg).

**Resposta:** $1{,}36\cdot 10^4\ \text{Pa}$.
:::

:::solved_exercise Exercício resolvido 4: a caixa-d'água
Uma caixa-d'água está $15\ \text{m}$ acima de uma torneira, que está fechada. Qual é a pressão manométrica da água na torneira? Use $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---resolution---
Com a torneira fechada, a água está em repouso, e a lei de Stevin vale entre a superfície da caixa e a torneira:

$$p_{man} = \mu\,g\,h = 1000\cdot 10\cdot 15 = 1{,}5\cdot 10^5\ \text{Pa}$$

Isso equivale a cerca de $1{,}5\ \text{atm}$ acima da pressão atmosférica. É por isso que, em prédios altos, os andares mais baixos têm mais pressão na água e os mais altos têm menos: a pressão só depende do desnível até a superfície livre da caixa.

**Resposta:** $1{,}5\cdot 10^5\ \text{Pa}$.
:::

:::real_world_application Pressão da água nos andares do prédio
Os projetistas de edifícios altos precisam controlar a pressão da água nas torneiras. Nos andares inferiores, a pressão pode ser excessiva e danificar canos e registros, então se instalam válvulas redutoras de pressão. Nos andares superiores, a pressão é baixa, e às vezes é necessário um sistema de bombas. Tudo isso decorre diretamente de $p = \mu\,g\,h$.
:::

:::curiosity A pressão arterial e o mercúrio
Quando alguém diz que sua pressão é "12 por 8", refere-se a $120$ e $80\ \text{mmHg}$: a máxima e a mínima pressão do sangue nas artérias, em milímetros de coluna de mercúrio, medidas por um aparelho que é um manômetro. A unidade é herança da lei de Stevin aplicada ao mercúrio, e continua em uso mesmo com aparelhos digitais.
:::
