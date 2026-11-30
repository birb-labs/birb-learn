---
title: As Leis da Radioatividade
---

:::text
## O que acontece com o núcleo quando ele emite radiação

Em 1913, os químicos **Frederick Soddy** e **Kasimir Fajans** (de forma independente) enunciaram as duas leis que descrevem como o núcleo muda ao emitir partículas. Elas decorrem de uma ideia simples: em toda reação nuclear, a soma dos números de massa $A$ e a soma dos números atômicos $Z$ **se conservam**.

## 1ª lei da radioatividade (Soddy)

Quando um núcleo emite uma partícula **alfa** ($^{4}_{2}\alpha$), o número de massa **diminui $4$ unidades** e o número atômico **diminui $2$ unidades**:

$$^{A}_{Z}\text{X} \;\to\; ^{A-4}_{Z-2}\text{Y} + ^{4}_{2}\alpha$$

## 2ª lei da radioatividade (Soddy-Fajans)

Quando um núcleo emite uma partícula **beta** ($^{0}_{-1}\beta$), o número de massa **não muda** e o número atômico **aumenta $1$ unidade**:

$$^{A}_{Z}\text{X} \;\to\; ^{A}_{Z+1}\text{Y} + ^{0}_{-1}\beta$$

## E a radiação gama?

A emissão gama ($^{0}_{0}\gamma$) não altera $A$ nem $Z$. O núcleo continua sendo o mesmo elemento, apenas com menos energia.

## Escrevendo e conferindo equações nucleares

Para conferir se uma equação nuclear está correta:

- some os **números de massa** (índices superiores) de cada lado: devem ser iguais;
- some os **números atômicos** (índices inferiores) de cada lado: devem ser iguais.

Para achar o produto desconhecido, calcule $A$ e $Z$ que faltam e use a tabela periódica para identificar o elemento pelo valor de $Z$.
:::

:::solved_exercise Exercício resolvido 1: decaimento alfa do urânio-238
O $^{238}_{92}\text{U}$ emite uma partícula alfa. Escreva a equação e identifique o produto.
---resolution---
Pela 1ª lei: $A = 238 - 4 = 234$ e $Z = 92 - 2 = 90$. O elemento com $Z = 90$ é o tório (Th).

$$^{238}_{92}\text{U} \;\to\; ^{234}_{90}\text{Th} + ^{4}_{2}\alpha$$

Conferência: $238 = 234 + 4$ e $92 = 90 + 2$.

**Resposta:** $^{234}_{90}\text{Th}$.
:::

:::solved_exercise Exercício resolvido 2: decaimento beta do tório-234
O $^{234}_{90}\text{Th}$ emite uma partícula beta. Qual é o núcleo formado?
---resolution---
Pela 2ª lei: $A$ não muda ($234$) e $Z = 90 + 1 = 91$. O elemento com $Z = 91$ é o protactínio (Pa).

$$^{234}_{90}\text{Th} \;\to\; ^{234}_{91}\text{Pa} + ^{0}_{-1}\beta$$

Conferência: $234 = 234 + 0$ e $90 = 91 + (-1)$.

**Resposta:** $^{234}_{91}\text{Pa}$.
:::

:::solved_exercise Exercício resolvido 3: quantas alfas e betas
O $^{238}_{92}\text{U}$ decai, em uma série de emissões, até o $^{206}_{82}\text{Pb}$, que é estável. Quantas partículas alfa e beta são emitidas?
---resolution---
Cada alfa diminui $A$ em $4$ e a beta não altera $A$. A diminuição total de $A$ é $238 - 206 = 32$, logo o número de alfas é:

$$x = \frac{32}{4} = 8$$

As $8$ alfas diminuem $Z$ em $8\cdot 2 = 16$: de $92$ iria para $76$. Como o $Z$ final é $82$, as betas devem ter aumentado $Z$ em $82 - 76 = 6$ unidades:

$$y = 6$$

**Resposta:** $8$ partículas alfa e $6$ partículas beta.
:::

:::solved_exercise Exercício resolvido 4: o rádio-226
O $^{226}_{88}\text{Ra}$ emite uma partícula alfa. Qual é o elemento formado e qual é o seu $A$ e o seu $Z$?
---resolution---
$A = 226 - 4 = 222$ e $Z = 88 - 2 = 86$. O elemento com $Z = 86$ é o radônio (Rn), um gás.

$$^{226}_{88}\text{Ra} \;\to\; ^{222}_{86}\text{Rn} + ^{4}_{2}\alpha$$

**Resposta:** $^{222}_{86}\text{Rn}$.
:::

:::solved_exercise Exercício resolvido 5: o tório-232
Quantas partículas alfa e beta são emitidas na transformação do $^{232}_{90}\text{Th}$ em $^{208}_{82}\text{Pb}$?
---resolution---
Diminuição de $A$: $232 - 208 = 24$, então $\dfrac{24}{4} = 6$ partículas alfa.

As $6$ alfas diminuem $Z$ em $12$: $90 - 12 = 78$. O $Z$ final é $82$, então as betas aumentaram $Z$ em $82 - 78 = 4$ unidades.

**Resposta:** $6$ partículas alfa e $4$ partículas beta.
:::

:::simulator decay-series-balancer {"A":238,"Z":92}
Reproduza a série do urânio
Tente levar o urânio-238 até o chumbo-206 com 8 emissões alfa e 6 emissões beta, em qualquer ordem. Confira que o resultado final é sempre o mesmo, com A igual a 206 e Z igual a 82.
:::

:::real_world_application Séries radioativas na natureza
O $^{238}\text{U}$ não decai em um único passo. Ele percorre uma **série radioativa** de $14$ etapas, passando por tório, protactínio, rádio, radônio, polônio e outros elementos, até chegar ao chumbo-206 estável. Existem três séries naturais (a do urânio-238, a do urânio-235 e a do tório-232), e é por isso que elementos radioativos como o rádio e o radônio existem na natureza, apesar de suas meias-vidas curtas: eles são continuamente reabastecidos pelo decaimento de "pais" de vida longa.
:::

:::curiosity O radônio nos porões
O radônio-222, produto do decaimento do rádio-226, é um gás nobre e radioativo que se infiltra a partir do solo e de rochas, e pode se acumular em porões e casas mal ventiladas. Como é um emissor alfa, o maior perigo é inalá-lo, porque os produtos do seu decaimento se depositam nos pulmões. Em muitos países, medir o radônio em casas é uma recomendação das autoridades de saúde.
:::
