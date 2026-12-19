---
title: Plano inclinado com atrito
---

:::text
## Forças em um plano inclinado rugoso

Um bloco de massa $m$ sobre um plano inclinado de ângulo $\theta$ sofre o peso $P = mg$, a normal $N$ (perpendicular ao plano) e o atrito $f$ (paralelo ao plano, oposto ao deslizamento). Decompondo o peso nos eixos paralelo e perpendicular ao plano:

$$P_x = m\,g\sin\theta \quad(\text{ao longo do plano}), \qquad P_y = m\,g\cos\theta \quad(\text{contra o plano})$$

Como não há movimento perpendicular ao plano:

$$\boxed{N = m\,g\cos\theta}$$

Perceba que a normal é **menor** que o peso e diminui com a inclinação: num plano quase vertical, o bloco mal encosta e quase não há atrito.
:::

:::text
## Descendo, subindo e a condição para deslizar

**Bloco que desce.** O atrito aponta para cima do plano, e

$$m\,g\sin\theta - \mu_c\,m\,g\cos\theta = m\,a \;\Rightarrow\; \boxed{a = g\,(\sin\theta - \mu_c\cos\theta)}$$

A massa se cancela: todos os blocos aceleram igual, qualquer que seja a massa.

**Bloco que sobe** (lançado ou puxado, já em movimento para cima). O atrito aponta para baixo, o mesmo sentido do componente do peso, e a desaceleração é maior:

$$a_{\text{desacel.}} = g\,(\sin\theta + \mu_c\cos\theta)$$

**Quando o bloco começa a deslizar.** Parado, o atrito estático equilibra o componente do peso: $f_e = mg\sin\theta$. O bloco está na iminência de escorregar quando $mg\sin\theta = \mu_e\,mg\cos\theta$, isto é:

$$\boxed{\tan\theta_{\min} = \mu_e}$$

Se $\tan\theta < \mu_e$, o bloco fica parado, qualquer que seja sua massa. Se $\tan\theta > \mu_e$, ele desliza. Esse é o "ângulo de repouso" da areia, dos grãos em uma pilha e dos carros estacionados em ladeiras.
:::

:::solved_exercise Exercício resolvido 1: descendo a rampa
Um bloco desce um plano inclinado de $37^\circ$ com $\mu_c = 0{,}50$. Qual é a sua aceleração? ($\sin 37^\circ = 0{,}6$, $\cos 37^\circ = 0{,}8$, $g = 10\ \text{m/s}^2$.)
---resolution---
$$a = g\,(\sin\theta - \mu_c\cos\theta) = 10\,(0{,}6 - 0{,}5\cdot 0{,}8) = 10\cdot 0{,}2 = 2\ \text{m/s}^2$$

**Resposta:** $2\ \text{m/s}^2$ plano abaixo.
:::

:::solved_exercise Exercício resolvido 2: subindo até parar
Um bloco é lançado plano acima com $10\ \text{m/s}$ em um plano de $37^\circ$ com $\mu_c = 0{,}50$. Que distância ele percorre até parar?
---resolution---
Na subida o atrito ajuda a frear:

$$a = g\,(\sin\theta + \mu_c\cos\theta) = 10\,(0{,}6 + 0{,}4) = 10\ \text{m/s}^2 \text{ (desaceleração)}$$

Pela equação de Torricelli, com $v = 0$:

$$0 = v_0^2 - 2\,a\,d \;\Rightarrow\; d = \frac{v_0^2}{2a} = \frac{100}{20} = 5\ \text{m}$$

**Resposta:** $5\ \text{m}$. Se o $\mu_e$ for menor que $\tan 37^\circ = 0{,}75$, o bloco volta a descer; senão, fica parado no ponto mais alto.
:::

:::solved_exercise Exercício resolvido 3: fica parado ou desliza?
Um bloco de $5\ \text{kg}$ é colocado em repouso sobre uma rampa de $37^\circ$ com $\mu_e = 0{,}80$. Ele desliza? Qual é o atrito que age sobre ele?
---resolution---
Compare a tangente do ângulo com o coeficiente: $\tan 37^\circ = 0{,}6/0{,}8 = 0{,}75 < \mu_e = 0{,}80$. Logo, o bloco **não desliza**.

O atrito é o estático, que vale só o necessário para equilibrar o componente do peso:

$$f_e = m\,g\sin\theta = 50\cdot 0{,}6 = 30\ \text{N}$$

Note que o máximo seria $\mu_e N = 0{,}80\cdot 40 = 32\ \text{N}$, e $30 < 32$, como esperado.

**Resposta:** não desliza, com $f_e = 30\ \text{N}$ (e não $32\ \text{N}$).
:::

:::solved_exercise Exercício resolvido 4: puxando plano acima com velocidade constante
Qual é a força paralela ao plano necessária para puxar um bloco de $5\ \text{kg}$ plano acima, com velocidade constante, em uma rampa de $37^\circ$ com $\mu_c = 0{,}50$?
---resolution---
Velocidade constante significa resultante nula. A força $F$ vence o componente do peso e o atrito, ambos plano abaixo:

$$F = m\,g\sin\theta + \mu_c\,m\,g\cos\theta = 30 + 0{,}50\cdot 40 = 50\ \text{N}$$

**Resposta:** $50\ \text{N}$.
:::

:::text
## Dica de resolução

- Escolha o eixo $x$ ao longo do plano, no sentido do movimento, e o eixo $y$ perpendicular a ele.
- Descubra primeiro o sentido do **deslizamento relativo**, porque é ele que dá o sentido do atrito.
- Sempre calcule $N$ antes do atrito. Se houver uma força externa inclinada em relação ao plano, ela também altera $N$.
- Em problemas de rampa com ângulos notáveis, use $\sin 37^\circ = 0{,}6$ e $\cos 37^\circ = 0{,}8$ (ou $\sin 30^\circ = 0{,}5$, $\cos 30^\circ \approx 0{,}87$).
:::

:::real_world_application Rampas de emergência em estradas
Nas descidas longas de serra há rampas de escape: pistas ascendentes cobertas com cascalho ou areia grossa. O componente do peso e o grande atrito de rolamento do material (equivalente a um $\mu$ elevado) fazem um caminhão sem freio parar em poucas centenas de metros. A distância depende de $g\,(\sin\theta + \mu\cos\theta)$, exatamente a desaceleração do bloco que sobe.
:::
