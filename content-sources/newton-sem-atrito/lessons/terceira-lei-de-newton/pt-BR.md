---
title: Terceira lei de Newton
---

:::text
## Ação e reação

> Se um corpo A exerce uma força sobre um corpo B, então B exerce sobre A uma força de **mesmo módulo, mesma direção e sentido oposto**.

Essas duas forças formam um **par ação-reação**:

$$\vec F_{AB} = -\vec F_{BA}$$

Características de um par ação-reação:

- surgem **simultaneamente** (não há "primeiro a ação, depois a reação");
- têm o mesmo módulo, a mesma direção e sentidos opostos;
- são do **mesmo tipo** (ambas de contato, ou ambas gravitacionais, ou ambas elétricas...);
- atuam em **corpos diferentes**.

A última característica é a mais importante: como as forças do par atuam em corpos diferentes, **elas nunca se anulam**. Para a segunda lei de um corpo, só importam as forças **que atuam sobre ele**.
:::

:::text
## Como identificar um par

Para achar a reação de uma força, troque os corpos: se a Terra puxa o corpo, o corpo puxa a Terra.

| Ação | Reação |
|---|---|
| A Terra atrai a pedra (peso da pedra) | A pedra atrai a Terra |
| O bloco empurra a mesa para baixo | A mesa empurra o bloco para cima (normal) |
| A mão puxa o fio | O fio puxa a mão |
| O pé chuta a bola | A bola "chuta" o pé |
| O motor de um foguete empurra os gases para trás | Os gases empurram o foguete para a frente |

Um erro comum: o **peso** de um bloco em repouso sobre uma mesa e a **normal** têm o mesmo módulo, mas **não** são ação e reação. Ambas atuam sobre o **mesmo** bloco, e são de tipos diferentes (gravitacional e de contato). A reação do peso é a força de atração que o bloco exerce sobre a Terra; a reação da normal é a força que o bloco exerce sobre a mesa.
:::

:::solved_exercise Exercício resolvido 1: dois patinadores no gelo
Dois patinadores estão parados em uma pista de gelo (sem atrito). Um, de $60\ \text{kg}$, empurra o outro, de $40\ \text{kg}$, com uma força de $120\ \text{N}$ durante o contato. Quais são as acelerações de cada um durante o empurrão?
---resolution---
Pela terceira lei, o segundo patinador também empurra o primeiro com $120\ \text{N}$, no sentido oposto. Cada um sofre, na horizontal, só a força do outro:

$$a_1 = \frac{F}{m_1} = \frac{120}{60} = 2\ \text{m/s}^2 \qquad a_2 = \frac{F}{m_2} = \frac{120}{40} = 3\ \text{m/s}^2$$

**Resposta:** $2\ \text{m/s}^2$ para o de $60\ \text{kg}$ e $3\ \text{m/s}^2$ para o de $40\ \text{kg}$, em sentidos opostos. As forças são iguais; as acelerações diferem porque as massas diferem.
:::

:::solved_exercise Exercício resolvido 2: o carro e o caminhão
Um caminhão de $10\,000\ \text{kg}$ e um carro de $1\,000\ \text{kg}$ colidem frontalmente. Durante o choque, o caminhão exerce no carro uma força de módulo $F$. Qual é o módulo da força que o carro exerce no caminhão? E como se comparam as acelerações dos dois?
---resolution---
Pela terceira lei, o carro exerce sobre o caminhão uma força de módulo **igual** a $F$, em sentido oposto.

As acelerações, porém, são inversamente proporcionais às massas:

$$\frac{a_{carro}}{a_{caminhão}} = \frac{F/1\,000}{F/10\,000} = 10$$

**Resposta:** as forças têm o mesmo módulo, e a aceleração do carro é $10$ vezes maior que a do caminhão. É por isso que o carro "sofre mais" no acidente.
:::

:::solved_exercise Exercício resolvido 3: um livro sobre a mesa
Um livro de $2\ \text{kg}$ está em repouso sobre uma mesa horizontal. Identifique as forças sobre o livro, quais delas se equilibram e qual é a reação de cada uma.
---resolution---
Forças sobre o livro:

- **peso** $\vec P$, de $20\ \text{N}$, vertical para baixo (a Terra atrai o livro);
- **normal** $\vec N$, de $20\ \text{N}$, vertical para cima (a mesa empurra o livro).

Elas se equilibram porque o livro está em repouso ($\vec F_R = \vec 0$), pela primeira lei. **Não** são ação e reação, porque atuam sobre o mesmo corpo.

Reações:

- reação de $\vec P$: o livro atrai a Terra para cima com $20\ \text{N}$;
- reação de $\vec N$: o livro empurra a mesa para baixo com $20\ \text{N}$.

**Resposta:** $P = N = 20\ \text{N}$, equilibradas sobre o livro; as reações atuam na Terra e na mesa, respectivamente.
:::

:::text
## Consequências práticas

- **Andar:** o pé empurra o chão para trás e o chão empurra a pessoa para a frente. Em uma pista lisa de gelo é difícil andar porque o chão não consegue reagir.
- **Foguetes:** ao expulsar gases para trás, o foguete é empurrado para a frente; não precisa de ar para "apoiar-se", e funciona no vácuo.
- **Remar:** o remo empurra a água para trás, e a água empurra o barco para a frente.
- **Cabo de guerra:** a corda é tracionada com a mesma força nas duas pontas, e o time vence pela força de atrito com o chão. Sem atrito, nenhum dos dois conseguiria resistir.

Para usar a terceira lei em um problema com vários corpos, isole cada corpo, desenhe só as forças que atuam **nele** e use a lei para relacionar as forças de um corpo com as do outro.
:::

:::real_world_application Foguetes e jatos
Um foguete lança gás em alta velocidade para trás; o gás empurra o foguete para a frente com força de mesmo módulo. Aviões a jato fazem o mesmo com o ar que passa pela turbina. Em um balão de festa solto sem amarrar, o ar sai para um lado e o balão voa para o outro: é a terceira lei em ação.
:::

:::curiosity A queda da Terra
Quando uma pedra de $1\ \text{kg}$ cai, a Terra também é puxada para ela, com a mesma força de $10\ \text{N}$. Mas a massa da Terra é de cerca de $6\cdot 10^{24}\ \text{kg}$, e sua aceleração é da ordem de $10^{-24}\ \text{m/s}^2$, imperceptível. A força é igual; o efeito, não.
:::
