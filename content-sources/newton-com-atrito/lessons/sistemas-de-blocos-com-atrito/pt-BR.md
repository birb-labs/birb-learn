---
title: Sistemas de blocos com atrito
---

:::text
## O método: isolar cada corpo

A estratégia para blocos ligados por fios ou em contato é a mesma de sempre, com um passo a mais para o atrito:

1. Desenhe as forças em **cada** bloco (peso, normal, atrito, tração ou força de contato, força externa).
2. Para cada bloco apoiado, ache a normal pelo equilíbrio **vertical** e calcule seu atrito: $f = \mu\,N$ com o $\mu$ de **cada** superfície.
3. Escreva a segunda lei na direção do movimento para cada bloco, com o sentido da aceleração escolhido como positivo.
4. Resolva o sistema de equações. Fios ideais e inextensíveis dão a mesma aceleração (em módulo) a todos os blocos ligados.

Um atalho útil: tomando **todos os blocos como um só sistema**, as trações e as forças de contato internas se cancelam (pares de ação e reação), e

$$F_{\text{ext}} - \sum f = M_{\text{total}}\,a$$

Depois, para achar uma tração ou uma força de contato, isole **um** bloco.
:::

:::solved_exercise Exercício resolvido 1: dois blocos ligados por fio
Os blocos $A$ ($2\ \text{kg}$) e $B$ ($3\ \text{kg}$) estão sobre um piso horizontal com $\mu_c = 0{,}20$ para ambos, ligados por um fio ideal. Uma força horizontal de $30\ \text{N}$ puxa $B$ para longe de $A$. Determine a aceleração e a tração no fio ($g = 10\ \text{m/s}^2$).
---resolution---
Atritos: $f_A = 0{,}20\cdot 20 = 4\ \text{N}$ e $f_B = 0{,}20\cdot 30 = 6\ \text{N}$.

Sistema inteiro: $30 - 4 - 6 = (2 + 3)\,a$, logo $a = 20/5 = 4\ \text{m/s}^2$.

Bloco $A$ (a tração o puxa para a frente, o atrito se opõe): $T - 4 = 2\cdot 4$, logo $T = 12\ \text{N}$.

Conferência com $B$: $30 - T - 6 = 3\cdot 4 \Rightarrow T = 12\ \text{N}$.

**Resposta:** $a = 4\ \text{m/s}^2$ e $T = 12\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 2: blocos em contato
Os blocos $A$ ($4\ \text{kg}$) e $B$ ($6\ \text{kg}$) estão encostados sobre um piso com $\mu_c = 0{,}10$. Uma força horizontal de $30\ \text{N}$ empurra $A$, que empurra $B$. Qual é a força que $A$ exerce sobre $B$?
---resolution---
Atritos: $f_A = 0{,}10\cdot 40 = 4\ \text{N}$ e $f_B = 0{,}10\cdot 60 = 6\ \text{N}$.

Sistema: $30 - 4 - 6 = 10\,a$, logo $a = 2\ \text{m/s}^2$.

Bloco $B$ (só recebe o contato de $A$ e sofre o próprio atrito): $N_{AB} - 6 = 6\cdot 2$, logo $N_{AB} = 18\ \text{N}$.

Conferência com $A$: $30 - N_{AB} - 4 = 4\cdot 2 \Rightarrow N_{AB} = 18\ \text{N}$.

**Resposta:** $18\ \text{N}$.
:::

:::text
## Bloco pendurado e bloco sobre a mesa

Um caso clássico: um bloco $A$ de massa $m_A$ sobre uma mesa rugosa é ligado por um fio, que passa por uma polia ideal, a um bloco $B$ de massa $m_B$ pendurado. O movimento só começa se a força motora, o peso de $B$, vencer o atrito estático máximo da mesa:

$$m_B\,g > \mu_e\,m_A\,g$$

Se isso acontece, com o atrito cinético $f_c = \mu_c m_A g$:

- Bloco $B$ (desce): $m_B g - T = m_B\,a$
- Bloco $A$ (move-se para a polia): $T - \mu_c m_A g = m_A\,a$

Somando as duas equações:

$$\boxed{a = \frac{m_B\,g - \mu_c\,m_A\,g}{m_A + m_B}}$$

É a máquina de Atwood com uma superfície rugosa: o atrito é só um peso a mais "contra" o movimento.
:::

:::solved_exercise Exercício resolvido 3: a mesa rugosa
O bloco $A$ de $4\ \text{kg}$ está sobre uma mesa com $\mu_c = 0{,}25$ e é ligado por um fio ideal, que passa por uma polia ideal, ao bloco $B$ de $6\ \text{kg}$ pendurado. O sistema é liberado do repouso (admita que o atrito estático máximo seja superado). Determine a aceleração e a tração.
---resolution---
Atrito em $A$: $f_c = 0{,}25\cdot 40 = 10\ \text{N}$.

Sistema: $60 - 10 = (4 + 6)\,a \Rightarrow a = 5\ \text{m/s}^2$.

Bloco $A$: $T - 10 = 4\cdot 5 \Rightarrow T = 30\ \text{N}$.

Conferência com $B$: $60 - T = 6\cdot 5 \Rightarrow T = 30\ \text{N}$.

**Resposta:** $a = 5\ \text{m/s}^2$ e $T = 30\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 4: o sistema se move ou não?
Na mesma montagem, o bloco $A$ tem $4\ \text{kg}$ e $\mu_e = 0{,}50$. Qual é a menor massa inteira de $B$, em quilogramas, que faz o sistema se mover?
---resolution---
O atrito estático máximo sobre $A$ é $\mu_e\,m_A\,g = 0{,}50\cdot 40 = 20\ \text{N}$.

O sistema só se move se o peso de $B$ superar esse valor: $m_B\cdot 10 > 20$, ou seja, $m_B > 2\ \text{kg}$.

Com $m_B = 2\ \text{kg}$ exatamente, o sistema está na iminência de deslizar (equilíbrio). A menor massa inteira que **garante** o movimento é $3\ \text{kg}$.

**Resposta:** $m_B > 2\ \text{kg}$; a menor massa inteira é $3\ \text{kg}$.
:::

:::text
## Cuidados frequentes

- **Cada bloco tem o seu atrito.** A normal de cada um é diferente quando as massas diferem.
- **A tração não é o peso** do bloco pendurado: só seria se o sistema estivesse em equilíbrio.
- **Atrito estático** só pode ser calculado por $\mu_e N$ na iminência. Antes disso, ele vale o que for preciso para $a = 0$.
:::
