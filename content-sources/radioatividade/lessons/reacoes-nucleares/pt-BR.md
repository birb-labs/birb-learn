---
title: Reações Nucleares
---

:::text
## Quando o núcleo muda de verdade

Em uma **reação química**, os átomos se rearranjam, mas seus **núcleos não mudam**, e a energia envolvida vem dos elétrons mais externos. Em uma **reação nuclear**, são os **núcleos** que se transformam: um elemento pode virar outro. As energias envolvidas são de **milhões de vezes maiores** que as das reações químicas.

Já vimos o decaimento radioativo, a reação nuclear **espontânea**. Há também reações nucleares **provocadas**, em que um núcleo é bombardeado com partículas. Em todas elas valem as mesmas regras de conservação:

- conservação do número de massa $A$ (soma dos índices superiores);
- conservação da carga, ou do número atômico $Z$ (soma dos índices inferiores);
- conservação da energia e da quantidade de movimento (incluindo a energia que equivale à massa, pela relação de Einstein).
:::

:::text
## Transmutação artificial

Em 1919, **Rutherford** bombardeou nitrogênio com partículas alfa e obteve oxigênio e um próton, a primeira transmutação artificial de um elemento:

$$^{14}_{7}\text{N} + ^{4}_{2}\alpha \;\to\; ^{17}_{8}\text{O} + ^{1}_{1}\text{p}$$

Desde então, físicos produziram em laboratório dezenas de elementos que não existem naturalmente (os transurânicos, com $Z > 92$).

## Fissão nuclear

Na **fissão**, um núcleo pesado, ao capturar um **nêutron**, se divide em **dois núcleos menores**, liberando alguns nêutrons e uma grande quantidade de energia. Um exemplo clássico é o do urânio-235:

$$^{235}_{92}\text{U} + ^{1}_{0}\text{n} \;\to\; ^{141}_{56}\text{Ba} + ^{92}_{36}\text{Kr} + 3\,^{1}_{0}\text{n} + \text{energia}$$

Os nêutrons liberados podem provocar novas fissões em outros núcleos, em uma **reação em cadeia**. Se a cadeia é controlada, a energia é liberada aos poucos, como em uma **usina nuclear**. Se não é controlada, a energia é liberada em frações de segundo, como em uma **bomba atômica**. Para que a cadeia se sustente, é preciso uma quantidade mínima de material físsil, a **massa crítica**.

## Fusão nuclear

Na **fusão**, dois núcleos **leves** se unem e formam um núcleo mais pesado, liberando ainda mais energia por unidade de massa que a fissão. Um exemplo é a fusão de dois isótopos do hidrogênio:

$$^{2}_{1}\text{H} + ^{3}_{1}\text{H} \;\to\; ^{4}_{2}\text{He} + ^{1}_{0}\text{n} + \text{energia}$$

É a reação que alimenta o **Sol** e as demais estrelas. Ela só ocorre em temperaturas de milhões de graus, em que os núcleos têm energia suficiente para vencer a repulsão elétrica. Ainda não se conseguiu produzir fusão controlada de modo economicamente viável na Terra, apesar de décadas de pesquisa.
:::

:::text
## De onde vem a energia

Nas reações nucleares, a massa total dos produtos é um pouco **menor** que a dos reagentes. A "massa que falta", o **defeito de massa** $\Delta m$, se transforma em energia, pela célebre equação de Einstein:

$$E = \Delta m\cdot c^2$$

em que $c \approx 3\cdot 10^8\ \text{m/s}$ é a velocidade da luz. Como $c^2$ é um número enorme ($9\cdot 10^{16}\ \text{m}^2/\text{s}^2$), uma pequena quantidade de massa se transforma em muita energia.
:::

:::solved_exercise Exercício resolvido 1: completando a fissão
Na reação $^{235}_{92}\text{U} + ^{1}_{0}\text{n} \to ^{141}_{56}\text{Ba} + ^{92}_{36}\text{Kr} + x\,^{1}_{0}\text{n}$, qual é o valor de $x$?
---resolution---
Conservação do número de massa:

$$235 + 1 = 141 + 92 + x\cdot 1 \quad\Rightarrow\quad 236 = 233 + x \quad\Rightarrow\quad x = 3$$

Conferência do número atômico: $92 + 0 = 56 + 36 + 0$.

**Resposta:** $x = 3$ nêutrons.
:::

:::solved_exercise Exercício resolvido 2: a fusão do deutério com o trítio
Na reação $^{2}_{1}\text{H} + ^{3}_{1}\text{H} \to ^{4}_{2}\text{He} + \text{X}$, que partícula é X?
---resolution---
Número de massa: $2 + 3 = 4 + A_X \Rightarrow A_X = 1$.

Número atômico: $1 + 1 = 2 + Z_X \Rightarrow Z_X = 0$.

Uma partícula com $A = 1$ e $Z = 0$ é um **nêutron**, $^{1}_{0}\text{n}$.

**Resposta:** um nêutron.
:::

:::solved_exercise Exercício resolvido 3: a transmutação de Rutherford
Na reação $^{14}_{7}\text{N} + ^{4}_{2}\alpha \to ^{17}_{8}\text{O} + \text{X}$, determine X.
---resolution---
Número de massa: $14 + 4 = 17 + A_X \Rightarrow A_X = 1$.

Número atômico: $7 + 2 = 8 + Z_X \Rightarrow Z_X = 1$.

Uma partícula com $A = 1$ e $Z = 1$ é um **próton**, $^{1}_{1}\text{p}$.

**Resposta:** um próton.
:::

:::solved_exercise Exercício resolvido 4: a energia de um grama de massa
Qual é a energia equivalente à conversão completa de $1\ \text{g}$ de massa? Use $c = 3\cdot 10^8\ \text{m/s}$.
---resolution---
Convertendo para quilogramas: $\Delta m = 1\ \text{g} = 1\cdot 10^{-3}\ \text{kg}$.

$$E = \Delta m\cdot c^2 = 1\cdot 10^{-3}\cdot (3\cdot 10^8)^2 = 1\cdot 10^{-3}\cdot 9\cdot 10^{16} = 9\cdot 10^{13}\ \text{J}$$

Isso equivale a cerca de $21$ quilotons de TNT, a energia liberada pela bomba de Nagasaki, que converteu em energia aproximadamente $1\ \text{g}$ de massa.

**Resposta:** $9\cdot 10^{13}\ \text{J}$.
:::

:::real_world_application Angra dos Reis
O Brasil tem duas usinas nucleares em operação, Angra 1 e Angra 2, em Angra dos Reis, no Rio de Janeiro, que usam a **fissão** do urânio-235 para aquecer água e movimentar turbinas, como em uma usina térmica comum, mas sem queimar combustíveis e sem emitir gases de efeito estufa na operação. Elas respondem por uma fração pequena, mas importante, da eletricidade do país. A principal dificuldade é o armazenamento dos rejeitos radioativos e a segurança do reator.
:::

:::curiosity O Sol é uma usina de fusão
No núcleo do Sol, cerca de $600$ milhões de toneladas de hidrogênio se transformam em hélio a cada segundo. Nesse processo, aproximadamente $4$ milhões de toneladas de massa são convertidas em energia por segundo, e é essa energia que chega à Terra como luz e calor. O Sol faz isso há cerca de $4{,}6$ bilhões de anos e ainda tem combustível para outros $5$ bilhões.
:::
