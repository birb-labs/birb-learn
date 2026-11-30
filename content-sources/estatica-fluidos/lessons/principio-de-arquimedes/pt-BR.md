---
title: Princípio de Arquimedes
---

:::text
## Por que as coisas flutuam

Uma pedra afunda na água, e um pedaço de madeira flutua. Um navio de aço gigantesco flutua, e uma moeda de aço afunda. Ao entrar em uma piscina, você se sente mais leve. A explicação de todos esses fenômenos é uma força: o **empuxo**.

Mergulhado em um líquido, um corpo sofre pressões em toda a sua superfície. Como a pressão aumenta com a profundidade (lei de Stevin), a pressão na parte de baixo do corpo é **maior** que na parte de cima. A soma dessas forças de pressão tem uma resultante **vertical, para cima**: o empuxo $\vec E$.

## O princípio

> Todo corpo mergulhado total ou parcialmente em um fluido em equilíbrio sofre uma força vertical, para cima, cujo módulo é igual ao **peso do fluido que ele desloca**.

$$\boxed{E = \mu_{L}\,V_{desl}\,g}$$

em que $\mu_L$ é a massa específica do **líquido** (não do corpo!), $V_{desl}$ é o volume de líquido deslocado, que é o volume da **parte submersa** do corpo, e $g$ a aceleração da gravidade. O empuxo aplica-se no centro de gravidade do volume de líquido deslocado.
:::

:::text
## Flutua ou afunda?

Comparamos o empuxo máximo (com o corpo totalmente submerso, $V_{desl} = V_{corpo}$) com o peso $P = \mu_c\,V\,g$. Isso se reduz a comparar as **massas específicas**:

| Situação | Condição | O que acontece |
|---|---|---|
| Corpo **menos denso** que o líquido | $\mu_c < \mu_L$ | Flutua parcialmente submerso, em equilíbrio: $E = P$ |
| Corpo **tão denso quanto** o líquido | $\mu_c = \mu_L$ | Fica em equilíbrio em qualquer profundidade (suspenso) |
| Corpo **mais denso** que o líquido | $\mu_c > \mu_L$ | Afunda, pois $E < P$ |

**Corpo que flutua.** Em equilíbrio, $E = P$:

$$\mu_L\,V_{sub}\,g = \mu_c\,V\,g \quad\Rightarrow\quad \frac{V_{sub}}{V} = \frac{\mu_c}{\mu_L}$$

A fração do volume que fica submersa é igual à razão entre as massas específicas.

**Corpo que afunda ou é segurado submerso.** O **peso aparente** é o peso menos o empuxo:

$$P_{ap} = P - E$$

É a força que sentimos ao segurar o corpo dentro da água: ele parece "mais leve".
:::

:::solved_exercise Exercício resolvido 1: empuxo em uma esfera submersa
Uma esfera de volume $2{,}0\ \text{L}$ está totalmente mergulhada na água ($\mu = 1000\ \text{kg/m}^3$). Qual é o empuxo sobre ela? Use $g = 10\ \text{m/s}^2$.
---resolution---
O volume deslocado é o da esfera, $V = 2{,}0\ \text{L} = 2{,}0\cdot 10^{-3}\ \text{m}^3$.

$$E = \mu_L\,V\,g = 1000\cdot 2{,}0\cdot 10^{-3}\cdot 10 = 20\ \text{N}$$

Note que o empuxo **não depende** do material da esfera: uma esfera de isopor e uma de chumbo, com o mesmo volume, recebem o mesmo empuxo.

**Resposta:** $20\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 2: o bloco de gelo
Um bloco de gelo ($\mu = 920\ \text{kg/m}^3$) flutua na água ($\mu = 1000\ \text{kg/m}^3$). Que fração do seu volume fica submersa?
---resolution---
Em equilíbrio, $E = P$, e a fração submersa é a razão das massas específicas:

$$\frac{V_{sub}}{V} = \frac{\mu_{gelo}}{\mu_{agua}} = \frac{920}{1000} = 0{,}92 = 92\,\%$$

Só $8\,\%$ do bloco fica acima da superfície. Em água do mar ($\mu \approx 1025\ \text{kg/m}^3$), a fração submersa seria $920/1025 \approx 90\,\%$, o que explica por que apenas a "ponta" de um iceberg é visível.

**Resposta:** $92\,\%$.
:::

:::solved_exercise Exercício resolvido 3: peso aparente de um bloco de alumínio
Um bloco de alumínio ($\mu = 2700\ \text{kg/m}^3$) de volume $1{,}0\ \text{L}$ é segurado totalmente submerso na água. Qual é o seu peso aparente? Use $g = 10\ \text{m/s}^2$.
---resolution---
Volume: $V = 1{,}0\cdot 10^{-3}\ \text{m}^3$.

Peso real: $P = \mu_c\,V\,g = 2700\cdot 1{,}0\cdot 10^{-3}\cdot 10 = 27\ \text{N}$.

Empuxo: $E = \mu_L\,V\,g = 1000\cdot 1{,}0\cdot 10^{-3}\cdot 10 = 10\ \text{N}$.

$$P_{ap} = P - E = 27 - 10 = 17\ \text{N}$$

**Resposta:** $17\ \text{N}$: o bloco "pesa" $17\ \text{N}$ dentro da água.
:::

:::simulator buoyancy {"bodyDensity":800,"fluidDensity":1000,"volume":10}
Flutua ou afunda?
Mude a densidade do corpo e a do líquido. Quando o corpo é menos denso, ele flutua com a fração submersa igual à razão das densidades. Quando é mais denso, afunda e o peso aparente aparece. Teste o caso de densidades iguais: o corpo fica suspenso.
:::

:::solved_exercise Exercício resolvido 4: um corpo que flutua
Um bloco de madeira de volume $0{,}50\ \text{m}^3$ e massa específica $600\ \text{kg/m}^3$ flutua na água. Determine o empuxo e o volume submerso. Use $g = 10\ \text{m/s}^2$.
---resolution---
O peso do bloco é:

$$P = \mu_c\,V\,g = 600\cdot 0{,}50\cdot 10 = 3000\ \text{N}$$

Como o bloco flutua em equilíbrio, $E = P = 3000\ \text{N}$. O volume submerso é o volume de água deslocada:

$$V_{sub} = \frac{E}{\mu_L\,g} = \frac{3000}{1000\cdot 10} = 0{,}30\ \text{m}^3$$

Conferência com a fração: $0{,}30/0{,}50 = 0{,}60 = 600/1000$. 

**Resposta:** $E = 3000\ \text{N}$ e $V_{sub} = 0{,}30\ \text{m}^3$.
:::

:::real_world_application Navios, submarinos e densímetros
Um navio de aço flutua porque seu casco é **oco**: a densidade média do conjunto (aço mais ar mais carga) é menor que a da água. Ele desloca um volume de água cujo peso iguala o peso do navio, e se for carregado demais afunda mais, aumentando o volume deslocado, até o limite. O submarino controla a flutuação enchendo ou esvaziando tanques de lastro com água e ar, regulando sua densidade média: mais densa, afunda; menos densa, sobe. O **densímetro** usa o mesmo princípio para medir a densidade de líquidos pela altura em que um flutuador fica submerso.
:::

:::curiosity Eureka
Segundo a tradição, o rei Hierão de Siracusa desconfiou de que o ourives tinha misturado prata na coroa de ouro que encomendou, e pediu ao sábio **Arquimedes** que o descobrisse sem danificar a peça. Diz-se que a ideia veio quando ele notou a água transbordar da banheira ao entrar nela: o volume de água deslocado era o volume do corpo. Comparando o empuxo sobre a coroa e sobre um bloco de ouro de mesmo peso, ele poderia descobrir se a coroa tinha a mesma densidade. A história de ele sair gritando "Eureka!" pelas ruas é provavelmente lenda, mas o princípio que leva seu nome é real.
:::
