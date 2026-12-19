---
title: Atrito estático e cinético
---

:::text
## De onde vem o atrito

Quando duas superfícies em contato tendem a deslizar (ou deslizam) uma sobre a outra, surge entre elas uma força que **se opõe ao deslizamento**: o **atrito**. Ele é paralelo à superfície de contato, enquanto a força normal $N$ é perpendicular a ela. As duas são, na verdade, componentes da mesma interação de contato.

O atrito depende de dois fatores:

- **Da natureza das superfícies**, resumida em um número sem unidade, o **coeficiente de atrito** $\mu$ (borracha sobre asfalto seco tem $\mu$ alto; metal sobre gelo, muito baixo).
- **Da compressão entre as superfícies**, medida pela força normal $N$.

Na escola, o atrito **não** depende da área de contato nem (no caso cinético) da velocidade. Dois tipos precisam ser distinguidos com cuidado.
:::

:::text
## Atrito estático: se ajusta à força aplicada

Enquanto o corpo **não desliza**, o atrito é **estático**, $f_e$. Ele não tem um valor fixo: assume exatamente o valor necessário para impedir o deslizamento, até um máximo:

$$\boxed{0 \le f_e \le \mu_e\,N}$$

- Se você empurra uma caixa pesada com uma força pequena, o atrito estático é igual a essa força (a caixa não se move, logo a resultante é nula).
- Se empurra com o dobro, o atrito dobra, e a caixa continua parada.
- Quando a força aplicada ultrapassa $\mu_e N$, o atrito não consegue mais compensá-la e o corpo começa a deslizar.

O valor $f_{e,\max} = \mu_e N$ é o atrito na **iminência de deslizamento**. Só nessa situação especial é correto escrever $f_e = \mu_e N$. Em qualquer outra situação estática, o atrito é calculado pela condição de equilíbrio ($F_R = 0$), e não pela fórmula.
:::

:::text
## Atrito cinético: tem valor fixo

Quando o corpo já desliza, o atrito é **cinético** (ou dinâmico) e tem módulo constante:

$$\boxed{f_c = \mu_c\,N}$$

Para um mesmo par de superfícies, $\mu_c \le \mu_e$. É por isso que é mais difícil **começar** a empurrar um armário do que **mantê-lo** em movimento: a força necessária cai assim que ele sai do lugar.

O gráfico do atrito em função da força $F$ aplicada paralelamente ao plano tem três trechos:

| Trecho | O que acontece | Valor do atrito |
|---|---|---|
| $F < \mu_e N$ | O corpo está parado | $f_e = F$ (uma reta a $45^\circ$) |
| $F = \mu_e N$ | Iminência de deslizamento | $f_e = \mu_e N$ (valor máximo) |
| $F > \mu_e N$ | O corpo desliza | $f_c = \mu_c N$ (um patamar horizontal, abaixo do pico) |

A reta sobe até o pico $\mu_e N$ e, em seguida, o gráfico "cai" para o patamar $\mu_c N$.
:::

:::solved_exercise Exercício resolvido 1: do repouso ao movimento
Uma caixa de $10\ \text{kg}$ repousa sobre um piso horizontal, com $\mu_e = 0{,}50$ e $\mu_c = 0{,}40$ ($g = 10\ \text{m/s}^2$). Uma força horizontal $F$ é aplicada. Determine o atrito e a aceleração para $F = 30\ \text{N}$ e para $F = 60\ \text{N}$.
---resolution---
No plano horizontal, $N = P = m\,g = 100\ \text{N}$. Então:

$$f_{e,\max} = \mu_e N = 0{,}50\cdot 100 = 50\ \text{N}, \qquad f_c = \mu_c N = 0{,}40\cdot 100 = 40\ \text{N}$$

**Para $F = 30\ \text{N}$:** como $30 < 50$, a caixa não se move. O atrito estático equilibra a força: $f_e = 30\ \text{N}$ e $a = 0$.

**Para $F = 60\ \text{N}$:** como $60 > 50$, a caixa desliza. O atrito passa a ser o cinético, $40\ \text{N}$:

$$a = \frac{F - f_c}{m} = \frac{60 - 40}{10} = 2\ \text{m/s}^2$$

**Resposta:** $f_e = 30\ \text{N}$ e $a = 0$; depois $f_c = 40\ \text{N}$ e $a = 2\ \text{m/s}^2$.
:::

:::text
## Força inclinada: a normal muda

Se a força $F$ aplicada faz um ângulo $\theta$ com a horizontal, ela tem componentes $F\cos\theta$ (horizontal) e $F\sin\theta$ (vertical). A componente vertical **altera a normal**:

- **Puxando para cima** (a corda sobe): $N = P - F\sin\theta$. A normal diminui, o atrito diminui.
- **Empurrando para baixo**: $N = P + F\sin\theta$. A normal aumenta, o atrito aumenta.

O procedimento é sempre o mesmo: (1) equilíbrio na vertical para achar $N$; (2) calcular o atrito; (3) segunda lei na horizontal com $F\cos\theta$.
:::

:::solved_exercise Exercício resolvido 2: puxando com a corda inclinada
Um bloco de $10\ \text{kg}$ é puxado, sobre um piso com $\mu_c = 0{,}50$, por uma força de $50\ \text{N}$ que faz $37^\circ$ acima da horizontal. Qual é a aceleração? ($\sin 37^\circ = 0{,}6$, $\cos 37^\circ = 0{,}8$, $g = 10\ \text{m/s}^2$.)
---resolution---
Vertical (sem aceleração): $N + F\sin\theta = P$, logo

$$N = 100 - 50\cdot 0{,}6 = 100 - 30 = 70\ \text{N}$$

Atrito cinético: $f_c = 0{,}50\cdot 70 = 35\ \text{N}$.

Horizontal: $F\cos\theta - f_c = m\,a$

$$a = \frac{50\cdot 0{,}8 - 35}{10} = \frac{40 - 35}{10} = 0{,}5\ \text{m/s}^2$$

**Resposta:** $0{,}5\ \text{m/s}^2$. Com a mesma força na horizontal, o atrito cinético seria $50\ \text{N}$ e a aceleração, nula: inclinar a corda para cima ajudou duplamente, pois reduziu a normal e, com ela, o atrito.
:::

:::solved_exercise Exercício resolvido 3: empurrando para baixo
Um estudante empurra uma caixa de $20\ \text{kg}$ com uma força de $100\ \text{N}$ dirigida $37^\circ$ **abaixo** da horizontal, e a caixa se move com velocidade constante. Qual é o coeficiente de atrito cinético? ($\sin 37^\circ = 0{,}6$, $\cos 37^\circ = 0{,}8$.)
---resolution---
Vertical: $N = P + F\sin\theta = 200 + 100\cdot 0{,}6 = 260\ \text{N}$.

Velocidade constante significa resultante nula na horizontal:

$$F\cos\theta = f_c \;\Rightarrow\; 100\cdot 0{,}8 = \mu_c\cdot 260 \;\Rightarrow\; \mu_c = \frac{80}{260} \approx 0{,}31$$

**Resposta:** $\mu_c \approx 0{,}31$.
:::

:::text
## O sentido do atrito

O atrito se opõe ao **deslizamento relativo entre as superfícies**, não necessariamente ao movimento do corpo em relação ao chão. Dois casos aparecem o tempo todo:

- Sobre um corpo que **desliza**, o atrito cinético tem sentido oposto ao da velocidade **relativa** à superfície.
- Quando **caminhamos** ou um carro **acelera**, o pé (ou o pneu) empurra o chão para trás, e o atrito estático do chão empurra a pessoa (ou o carro) **para a frente**. O atrito é a força que causa o movimento.

Sem atrito estático, andar no gelo é impossível: não há como o chão responder à nossa tentativa de empurrá-lo.
:::

:::real_world_application Por que os pneus rolam e não derrapam
Em um pneu que rola sem deslizar, o ponto de contato com a pista está instantaneamente em repouso em relação a ela. Por isso, o atrito que age é o **estático**, que pode chegar a $\mu_e N$, maior que o cinético. Quando o motorista freia com as rodas travadas, o pneu desliza e passa a valer o atrito cinético, menor: a frenagem piora e o carro perde controle. É o princípio do sistema ABS, que evita o travamento das rodas para manter o atrito estático e a capacidade de esterçar.
:::

:::curiosity Atrito não é só um incômodo
Sem atrito, não conseguiríamos caminhar, segurar um copo, apertar um parafuso, nem frear um carro. Ao mesmo tempo, em máquinas, o atrito gasta energia e aquece as peças, e por isso se usa óleo para reduzir $\mu$. Quase toda ferramenta humana equilibra os dois lados do atrito.
:::
