---
title: Vasos Comunicantes
---

:::text
## Recipientes ligados entre si

Chamamos de **vasos comunicantes** dois ou mais recipientes ligados por um tubo ou pela base, de modo que o líquido possa passar livremente de um para o outro. Despejando um líquido neles, observamos algo notável:

> Em equilíbrio, um **mesmo líquido** atinge a **mesma altura** em todos os vasos, independentemente do formato e do tamanho de cada um.

Isso é uma consequência direta da lei de Stevin. Todos os pontos do líquido à mesma altura têm a mesma pressão, e a pressão na superfície de cada vaso é $p_0$, a pressão atmosférica. Se uma das superfícies estivesse mais alta que as outras, a pressão na base dessa coluna seria maior, e o líquido escoaria para os outros vasos até se nivelar.
:::

:::text
## Líquidos diferentes: alturas inversamente proporcionais às densidades

Quando os vasos comunicantes contêm **líquidos que não se misturam** (um tubo em U com água e óleo, por exemplo), as alturas das colunas medidas a partir da superfície de separação são **inversamente proporcionais** às massas específicas:

$$\mu_1\,h_1 = \mu_2\,h_2$$

Foi a relação que usamos para o tubo em U na lição anterior. O líquido menos denso forma uma coluna mais alta que a do mais denso.

## Aplicações

- **Nível de pedreiro:** uma mangueira transparente com água serve para marcar pontos na mesma altura em paredes distantes: as superfícies da água em cada ponta têm sempre o mesmo nível.
- **Abastecimento de água:** a caixa-d'água de um bairro fica em um ponto alto, e a água chega às casas pelos canos, subindo até o nível da caixa, mas não além dele.
- **Poços artesianos:** a água sobe sozinha quando o lençol subterrâneo está em um nível mais alto que a superfície onde se perfura.
- **Chaleiras e bules:** o bico e o corpo são vasos comunicantes, então a água no bico nunca fica abaixo do nível interno.
- **Eclusas:** permitem que navios subam e desçam entre níveis de rios ao conectar os trechos de níveis diferentes.
:::

:::solved_exercise Exercício resolvido 1: mercúrio e água
Em um tubo em U aberto, a superfície de separação entre mercúrio ($\mu = 13\,600\ \text{kg/m}^3$) e água ($\mu = 1000\ \text{kg/m}^3$) é tal que a coluna de mercúrio, acima desse nível no outro ramo, tem $2{,}0\ \text{cm}$. Qual é a altura da coluna de água acima da superfície de separação?
---resolution---
Igualando as pressões no nível da superfície de separação:

$$\mu_{Hg}\,h_{Hg} = \mu_{agua}\,h_{agua} \quad\Rightarrow\quad 13\,600\cdot 2{,}0 = 1000\cdot h_{agua}$$

$$h_{agua} = \frac{27\,200}{1000} = 27{,}2\ \text{cm}$$

**Resposta:** $27{,}2\ \text{cm}$: a coluna de água é $13{,}6$ vezes mais alta que a de mercúrio.
:::

:::solved_exercise Exercício resolvido 2: o formato não importa
Dois vasos comunicantes, um estreito (área $10\ \text{cm}^2$) e outro largo (área $100\ \text{cm}^2$), contêm água. Despeja-se água no vaso largo até $30\ \text{cm}$ de altura. Após o equilíbrio, qual é a altura da água no vaso estreito? E a pressão no fundo de cada vaso? Use $g = 10\ \text{m/s}^2$ e $\mu = 1000\ \text{kg/m}^3$ (considere apenas a pressão da água).
---resolution---
Os dois vasos estão em comunicação e contêm o mesmo líquido. Em equilíbrio, o nível é o mesmo nos dois, independentemente das áreas: **a altura é a mesma**, $30\ \text{cm}$ acima do fundo (supondo os fundos no mesmo nível).

A pressão no fundo de cada um é:

$$p = \mu\,g\,h = 1000\cdot 10\cdot 0{,}30 = 3000\ \text{Pa}$$

A pressão é igual nos dois fundos, embora o vaso largo tenha $10$ vezes mais água: nele a **força** sobre o fundo é $10$ vezes maior, pois $F = p\,A$.

**Resposta:** $30\ \text{cm}$ nos dois vasos e $3000\ \text{Pa}$ no fundo de cada um.
:::

:::solved_exercise Exercício resolvido 3: a mangueira de nível
Um pedreiro usa uma mangueira cheia de água para nivelar dois pontos. Em uma das pontas, o nível da água está marcado em uma parede, a $1{,}20\ \text{m}$ do chão. Na outra ponta, em outra parede, ele aproxima a mangueira até que o nível da água coincida com a marca desse lado, a $1{,}35\ \text{m}$ do chão local. O que se conclui sobre os dois pontos de referência do chão?
---resolution---
Os dois níveis de água estão **na mesma altura** (vasos comunicantes). Logo, a marca de um lado está na mesma altura absoluta que a do outro. Como a marca de um lado está a $1{,}20\ \text{m}$ do chão local e a outra a $1{,}35\ \text{m}$ do chão local, o chão do segundo ponto está $0{,}15\ \text{m}$ **mais baixo** que o do primeiro:

$$1{,}35 - 1{,}20 = 0{,}15\ \text{m}$$

**Resposta:** o chão do segundo ponto está $15\ \text{cm}$ abaixo do chão do primeiro.
:::

:::real_world_application A caixa-d'água e a rua
A água só chega às torneiras de uma casa por gravidade se a caixa-d'água estiver **acima** delas. Quanto maior o desnível entre a caixa e a torneira, maior a pressão. Por isso a caixa é instalada no ponto mais alto do telhado, e é por isso que, em ruas altas de uma cidade, a água às vezes falta quando o reservatório do bairro está baixo: o nível do reservatório não consegue empurrá-la até lá em cima.
:::

:::curiosity O erro dos aquedutos romanos que não era erro
Os romanos construíram aquedutos com arcos altos e longos, e muita gente acha que eles não sabiam usar tubos sob pressão. Na verdade, eles conheciam os **sifões invertidos**: em vales profundos, usavam tubulações de chumbo ou pedra que desciam e subiam, aproveitando o princípio dos vasos comunicantes. A água sobe do outro lado do vale até quase o nível de onde partiu, e a pressão é grande no fundo, por isso os tubos eram reforçados.
:::
