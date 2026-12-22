---
title: Plano inclinado sem atrito
---

:::text
## Decompondo o peso

Em um plano inclinado de ângulo $\theta$ com a horizontal, o peso $\vec P$ é vertical, mas o movimento acontece ao longo do plano. Por isso escolhemos eixos **paralelo** e **perpendicular** ao plano e decompomos o peso:

$$P_x = P\sin\theta \quad(\text{paralelo ao plano, para baixo}) \qquad P_y = P\cos\theta \quad(\text{perpendicular ao plano})$$

O ângulo entre o peso e a perpendicular ao plano é o mesmo $\theta$ da inclinação do plano. Casos extremos: com $\theta = 0$ o plano é horizontal ($P_x = 0$, $P_y = P$); com $\theta = 90^\circ$ é vertical ($P_x = P$, $P_y = 0$).
:::

:::text
## Bloco no plano liso

Para um bloco de massa $m$ sobre um plano inclinado **sem atrito**, as forças são o peso e a normal $\vec N$ (perpendicular ao plano).

- Perpendicular ao plano (sem movimento): $N = P\cos\theta = m\,g\cos\theta$.
- Paralelo ao plano: a única força é $P\sin\theta$:

$$m\,a = m\,g\sin\theta \quad\Rightarrow\quad \boxed{a = g\sin\theta}$$

A aceleração **não depende da massa**. Se o bloco sobe com velocidade inicial, ele desacelera com o mesmo $a = g\sin\theta$ (a aceleração aponta sempre plano abaixo).

Para manter o bloco em **equilíbrio**, é preciso uma força $F = m\,g\sin\theta$ paralela ao plano, para cima.

Valores úteis: $\sin 30^\circ = 0{,}5$; $\sin 37^\circ = 0{,}6$ e $\cos 37^\circ = 0{,}8$; $\sin 45^\circ = \cos 45^\circ \approx 0{,}71$; $\sin 53^\circ = 0{,}8$ e $\cos 53^\circ = 0{,}6$; $\sin 60^\circ \approx 0{,}87$.
:::

:::solved_exercise Exercício resolvido 1: bloco descendo
Um bloco de $4\ \text{kg}$ é solto do repouso no topo de um plano inclinado liso de $30^\circ$ e $5\ \text{m}$ de comprimento. Determine a normal, a aceleração e a velocidade ao chegar à base.
---resolution---
$$N = m\,g\cos 30^\circ = 40\cdot 0{,}87 \approx 34{,}6\ \text{N}$$

$$a = g\sin 30^\circ = 10\cdot 0{,}5 = 5\ \text{m/s}^2$$

Torricelli: $v^2 = 2\,a\,\Delta s = 2\cdot 5\cdot 5 = 50$, então $v = \sqrt{50} \approx 7{,}1\ \text{m/s}$.

**Resposta:** $N \approx 34{,}6\ \text{N}$, $a = 5\ \text{m/s}^2$ e $v \approx 7{,}1\ \text{m/s}$. A massa não aparece na aceleração.
:::

:::solved_exercise Exercício resolvido 2: força que mantém o bloco parado
Qual é a força paralela ao plano necessária para manter em equilíbrio um bloco de $6\ \text{kg}$ sobre um plano inclinado liso de $37^\circ$? ($\sin 37^\circ = 0{,}6$)
---resolution---
$$F = m\,g\sin\theta = 6\cdot 10\cdot 0{,}6 = 36\ \text{N}$$

**Resposta:** $36\ \text{N}$, plano acima.
:::

:::simulator energy-track {"mass":2,"height":5,"g":10,"friction":false}
Pista sem atrito
Solte o corpo em uma pista lisa e observe as energias. Sem atrito, a velocidade em cada ponto depende só da altura, não da forma da pista. Em um plano inclinado liso ocorre o mesmo: a aceleração $g\sin\theta$ é menor que $g$, mas o corpo chega à base com a mesma velocidade de uma queda livre da mesma altura.
:::

:::text
## Dois blocos: plano e fio

Quando um bloco no plano está ligado por um fio ideal (e polia ideal) a um bloco pendurado, escreva a segunda lei para cada um, tomando como positivo o sentido do movimento provável:

- bloco no plano: $T - m_1 g\sin\theta = m_1\,a$ (se ele sobe);
- bloco pendurado: $m_2 g - T = m_2\,a$.

Somando: $a = \dfrac{m_2 g - m_1 g\sin\theta}{m_1 + m_2}$. Se o resultado for negativo, o sentido real é o oposto.

O sistema está em **equilíbrio** quando $m_2 = m_1\sin\theta$.
:::

:::solved_exercise Exercício resolvido 3: plano e bloco pendurado
Um bloco de $4\ \text{kg}$ sobre um plano liso de $30^\circ$ é ligado por um fio ideal, que passa por uma polia ideal no topo, a um bloco pendurado de $3\ \text{kg}$. Soltos do repouso, qual é a aceleração e a tração?
---resolution---
Peso do bloco pendurado: $30\ \text{N}$. Componente do peso do bloco do plano ao longo do plano: $40\cdot 0{,}5 = 20\ \text{N}$.

O pendurado desce e o do plano sobe:

$$a = \frac{30 - 20}{4 + 3} = \frac{10}{7} \approx 1{,}43\ \text{m/s}^2$$

Tração (bloco pendurado): $30 - T = 3\cdot\dfrac{10}{7}$, então $T = 30 - \dfrac{30}{7} = \dfrac{180}{7} \approx 25{,}7\ \text{N}$.

**Resposta:** $a \approx 1{,}43\ \text{m/s}^2$ e $T \approx 25{,}7\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 4: bloco lançado plano acima
Um bloco é lançado com $12\ \text{m/s}$ plano acima em uma rampa lisa de $30^\circ$. Até que distância ao longo da rampa ele sobe?
---resolution---
A aceleração é $a = g\sin 30^\circ = 5\ \text{m/s}^2$, dirigida plano abaixo, então a desaceleração é de $5\ \text{m/s}^2$.

$$v^2 = v_0^2 - 2\,a\,d \quad\Rightarrow\quad 0 = 144 - 10\,d \quad\Rightarrow\quad d = 14{,}4\ \text{m}$$

**Resposta:** $14{,}4\ \text{m}$ ao longo do plano (altura de $7{,}2\ \text{m}$).
:::

:::real_world_application Rampas e estradas
Uma rampa reduz a força necessária para elevar uma carga, $F = P\sin\theta$, ao custo de um percurso maior. Rampas de acessibilidade e estradas de serra usam inclinações pequenas pelo mesmo motivo: quanto menor $\theta$, menor a componente do peso que precisa ser vencida.
:::

:::curiosity Galileu e o plano inclinado
Galileu usou planos inclinados para estudar a queda dos corpos: com $a = g\sin\theta$ pequeno, o movimento é lento o bastante para ser cronometrado. Ele descobriu que a distância percorrida cresce com o quadrado do tempo.
:::
