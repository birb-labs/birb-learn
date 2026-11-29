---
title: Conceitos Iniciais de Hidrostática
---

:::text
## O que é um fluido

**Fluido** é toda substância que **escoa** e toma a forma do recipiente que a contém: os **líquidos** e os **gases**. A **Hidrostática** estuda os fluidos **em repouso**, principalmente os líquidos: como a pressão se distribui dentro deles, por que alguns objetos flutuam e como transmitimos forças por meio de um líquido.

Duas grandezas são a base de todo o capítulo: a **massa específica** (densidade) e a **pressão**.
:::

:::text
## Massa específica e densidade

A **massa específica** de uma substância (também chamada de **densidade absoluta**) é a razão entre a massa de uma amostra e o volume que ela ocupa:

$$\mu = \frac{m}{V}$$

A unidade no SI é o $\text{kg/m}^3$. Uma unidade muito usada é o $\text{g/cm}^3$, e a conversão é:

$$1\ \text{g/cm}^3 = 1000\ \text{kg/m}^3$$

Outras equivalências úteis de volume: $1\ \text{L} = 1\ \text{dm}^3 = 10^{-3}\ \text{m}^3$ e $1\ \text{mL} = 1\ \text{cm}^3$.

| Substância | Massa específica ($\text{kg/m}^3$) |
|---|---|
| Ar (ao nível do mar) | $1{,}2$ |
| Gelo | $920$ |
| Álcool etílico | $800$ |
| Água | $1000$ |
| Alumínio | $2700$ |
| Ferro | $7800$ |
| Chumbo | $11300$ |
| Mercúrio | $13600$ |

**Densidade relativa.** É a razão entre a massa específica de uma substância e a da água: ela não tem unidade. Um material de densidade relativa $0{,}8$ tem $800\ \text{kg/m}^3$. Em geral, nas provas, "densidade" é usada para ambas as ideias, e é o contexto que diz se há unidade.

**Atenção:** a massa específica é uma propriedade da **substância** (em dadas condições). Já a **densidade de um objeto** pode ser menor que a do material de que ele é feito, se o objeto for oco, como um navio de aço.
:::

:::solved_exercise Exercício resolvido 1: densidade de um bloco
Um bloco tem massa de $200\ \text{g}$ e volume de $250\ \text{cm}^3$. Calcule sua massa específica em $\text{g/cm}^3$ e em $\text{kg/m}^3$. Ele flutuaria na água?
---resolution---
$$\mu = \frac{m}{V} = \frac{200}{250} = 0{,}8\ \text{g/cm}^3$$

Convertendo: $0{,}8\ \text{g/cm}^3 = 0{,}8\cdot 1000 = 800\ \text{kg/m}^3$.

Como $800 < 1000\ \text{kg/m}^3$ (água), o bloco é menos denso que a água e **flutuaria**.

**Resposta:** $0{,}8\ \text{g/cm}^3 = 800\ \text{kg/m}^3$; flutua.
:::

:::solved_exercise Exercício resolvido 2: a massa de água de uma piscina
Uma piscina tem $5\ \text{m}$ de comprimento, $2\ \text{m}$ de largura e $1\ \text{m}$ de profundidade, completamente cheia de água ($\mu = 1000\ \text{kg/m}^3$). Qual é a massa da água?
---resolution---
O volume é $V = 5\cdot 2\cdot 1 = 10\ \text{m}^3$. Então:

$$m = \mu\,V = 1000\cdot 10 = 10\,000\ \text{kg}$$

**Resposta:** $10\,000\ \text{kg}$, ou $10$ toneladas.
:::

:::text
## Pressão

Quando uma força $F$ atua **perpendicularmente** a uma superfície de área $A$, a **pressão** média sobre ela é:

$$P = \frac{F}{A}$$

A pressão mede **como a força se distribui** pela área. A mesma força produz efeitos muito diferentes dependendo da área de contato: uma faca afiada corta porque concentra a força em uma área minúscula; uma raquete de neve evita que a pessoa afunde porque espalha o peso em uma área grande.

A unidade no SI é o **pascal** (Pa):

$$1\ \text{Pa} = 1\ \text{N/m}^2$$

Outras unidades comuns e suas relações aproximadas:

- $1\ \text{atm} \approx 1{,}0\cdot 10^5\ \text{Pa}$ (valor exato: $1{,}013\cdot 10^5\ \text{Pa}$);
- $1\ \text{atm} = 760\ \text{mmHg} = 76\ \text{cmHg}$;
- $1\ \text{bar} = 10^5\ \text{Pa}$.

Nos fluidos, a pressão em um ponto atua em **todas as direções** e sempre **perpendicularmente** às paredes que o limitam. Ela é uma grandeza **escalar**.
:::

:::solved_exercise Exercício resolvido 3: de pé sobre um e sobre dois pés
Uma pessoa de $60\ \text{kg}$ está de pé. A área total de contato de seus dois pés com o chão é de $0{,}03\ \text{m}^2$. Qual é a pressão que ela exerce sobre o chão? E se ela ficar apoiada em apenas um pé? Dado: $g = 10\ \text{m/s}^2$.
---resolution---
O peso é $P = m\,g = 60\cdot 10 = 600\ \text{N}$, e a força é perpendicular ao chão.

Dois pés ($A = 0{,}03\ \text{m}^2$):

$$p = \frac{F}{A} = \frac{600}{0{,}03} = 20\,000\ \text{Pa}$$

Um pé (metade da área, $A = 0{,}015\ \text{m}^2$):

$$p = \frac{600}{0{,}015} = 40\,000\ \text{Pa}$$

**Resposta:** $20\,000\ \text{Pa}$ com dois pés e $40\,000\ \text{Pa}$ com um pé: a pressão dobra quando a área cai pela metade.
:::

:::solved_exercise Exercício resolvido 4: a ponta de uma tachinha
Uma pessoa empurra uma tachinha com uma força de $20\ \text{N}$. A ponta tem área de $0{,}25\ \text{mm}^2$. Qual é a pressão na ponta? Dado: $1\ \text{mm}^2 = 10^{-6}\ \text{m}^2$.
---resolution---
A área da ponta é $A = 0{,}25\cdot 10^{-6} = 2{,}5\cdot 10^{-7}\ \text{m}^2$.

$$p = \frac{F}{A} = \frac{20}{2{,}5\cdot 10^{-7}} = 8\cdot 10^{7}\ \text{Pa}$$

A pressão equivale a $800$ vezes a pressão atmosférica, o que explica por que a ponta penetra na madeira.

**Resposta:** $8\cdot 10^{7}\ \text{Pa}$.
:::

:::real_world_application Salto alto, tênis e pneus
Uma pessoa de salto fino pode causar mais danos a um piso de madeira do que um elefante de patas largas: a área do salto é minúscula, e a pressão sobre o chão é enorme. Pela mesma razão, os tratores usam esteiras largas para não afundar em terreno mole, e as facas e agulhas têm pontas afiadas. Em todos os casos, para alterar a pressão, o que se altera é a **área de contato**.
:::

:::curiosity A cama de pregos
Deitar sobre uma cama de pregos não fere porque o peso do corpo é distribuído por **centenas** de pontas. A força total é a mesma, mas, dividida por uma área de contato total grande, a pressão em cada ponta fica abaixo do necessário para perfurar a pele. Em um único prego, o resultado seria outro: é a mesma situação da tachinha do Exercício 4.
:::
