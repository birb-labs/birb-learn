---
title: Máquina de Atwood e polias ideais
---

:::text
## Polias ideais

Uma **polia ideal** tem massa desprezível e eixo sem atrito. Em um fio ideal que passa por ela:

- a **tração é a mesma** dos dois lados da polia;
- a polia apenas muda a direção da força;
- o fio é inextensível, então os corpos presos a ele têm acelerações de **mesmo módulo** (um sobe quando o outro desce).

A polia que fica presa ao teto (**polia fixa**) só desvia a força. A polia presa ao corpo que se move (**polia móvel**) também divide a carga: se um corpo pende de uma polia móvel sustentada por dois trechos de fio, cada trecho suporta metade do peso (com tudo em equilíbrio).

$$T = \frac{P}{2} \quad\text{(polia móvel em equilíbrio, fios verticais)}$$
:::

:::text
## A máquina de Atwood

A **máquina de Atwood** é formada por dois blocos de massas $m_1$ e $m_2$ ($m_1 > m_2$) ligados por um fio ideal que passa por uma polia fixa ideal. Ao ser solta, a massa maior desce e a menor sobe, com a mesma aceleração $a$.

Para o bloco 1 (desce): $P_1 - T = m_1\,a$.
Para o bloco 2 (sobe): $T - P_2 = m_2\,a$.

Somando, a tração desaparece:

$$\boxed{a = \frac{(m_1 - m_2)\,g}{m_1 + m_2}} \qquad \boxed{T = \frac{2\,m_1\,m_2}{m_1 + m_2}\,g}$$

Observações:

- se $m_1 = m_2$, $a = 0$ e $T = m\,g$ (equilíbrio);
- $a$ é sempre menor que $g$; quanto menor a diferença de massas, menor $a$;
- $T$ fica entre $P_2$ e $P_1$.

A leitura de um dinamômetro preso no teto, sustentando a polia, é $2\,T$ (a polia é puxada para baixo pelos dois lados do fio).
:::

:::solved_exercise Exercício resolvido 1: a máquina de Atwood
Em uma máquina de Atwood, $m_1 = 3\ \text{kg}$ e $m_2 = 2\ \text{kg}$. Determine a aceleração dos blocos e a tração no fio.
---resolution---
$$a = \frac{(3 - 2)\cdot 10}{3 + 2} = 2\ \text{m/s}^2$$

Tração (pelo bloco de $2\ \text{kg}$, que sobe): $T - 20 = 2\cdot 2$, logo $T = 24\ \text{N}$.

Conferência pelo bloco de $3\ \text{kg}$: $30 - T = 3\cdot 2 = 6$, logo $T = 24\ \text{N}$.

**Resposta:** $a = 2\ \text{m/s}^2$ e $T = 24\ \text{N}$.
:::

:::solved_exercise Exercício resolvido 2: o dinamômetro no teto
Na máquina do exercício anterior, a polia fica presa ao teto por um dinamômetro ideal. Qual é a sua leitura enquanto os blocos se movem? E se os blocos estivessem parados e em equilíbrio, com $m_1 = m_2 = 2{,}5\ \text{kg}$?
---resolution---
Com os blocos em movimento, a polia (massa desprezível) é puxada para baixo por duas trações:

$$F = 2\,T = 2\cdot 24 = 48\ \text{N}$$

Note que é menor que o peso total, $50\ \text{N}$, pois o sistema acelera (o centro de massa do sistema desce com aceleração).

Em equilíbrio, $T = 25\ \text{N}$ e $F = 2\cdot 25 = 50\ \text{N}$, igual ao peso total.

**Resposta:** $48\ \text{N}$ em movimento e $50\ \text{N}$ em equilíbrio.
:::

:::text
## Aceleração do centro de massa e outras montagens

A mesma estratégia vale para qualquer montagem com polias ideais:

1. Defina o sentido positivo do movimento de cada corpo (para onde cada um vai acelerar).
2. Escreva $F_R = m\,a$ para cada corpo, com a tração $T$ de cada fio.
3. Relacione as acelerações pela **condição de fio inextensível**.
4. Resolva o sistema.

Para uma **polia móvel**, o deslocamento do corpo é **metade** do deslocamento da ponta do fio que se puxa, e a aceleração do corpo é metade da da ponta do fio. A força necessária é metade do peso, mas a ponta do fio percorre o dobro da distância (a vantagem mecânica não ganha trabalho).
:::

:::solved_exercise Exercício resolvido 3: polia móvel
Uma carga de $40\ \text{kg}$ é sustentada em repouso por uma polia móvel ideal, de massa desprezível, presa a dois trechos verticais de um mesmo fio. Uma pessoa segura a ponta livre do fio. Qual é a força que ela faz? Para a carga subir $1\ \text{m}$, quanto fio a pessoa recolhe?
---resolution---
O peso da carga é $400\ \text{N}$. Dois trechos do fio sustentam a polia, cada um com tração $T$:

$$2\,T = 400 \quad\Rightarrow\quad T = 200\ \text{N}$$

A pessoa faz $200\ \text{N}$. Para a carga subir $1\ \text{m}$, cada um dos dois trechos encurta $1\ \text{m}$, então ela recolhe $2\ \text{m}$ de fio.

**Resposta:** $200\ \text{N}$ e $2\ \text{m}$ de fio.
:::

:::solved_exercise Exercício resolvido 4: um bloco entre dois pendurados
Um bloco de $3\ \text{kg}$ está sobre uma mesa lisa. Dois fios ideais saem dele em sentidos opostos, cada um passando por uma polia ideal na borda da mesa: de um lado pende um bloco de $2\ \text{kg}$ e do outro, um de $5\ \text{kg}$. Determine a aceleração do sistema.
---resolution---
O bloco de $5\ \text{kg}$ puxa para um lado com peso $50\ \text{N}$ e o de $2\ \text{kg}$ puxa para o outro com $20\ \text{N}$. Na direção do movimento, a força resultante sobre o sistema é

$$F_R = 50 - 20 = 30\ \text{N}$$

e a massa total é $3 + 2 + 5 = 10\ \text{kg}$:

$$a = \frac{30}{10} = 3\ \text{m/s}^2$$

**Resposta:** $3\ \text{m/s}^2$, com o bloco de $5\ \text{kg}$ descendo.
:::

:::real_world_application Elevadores e contrapesos
Os elevadores usam um contrapeso, de massa próxima à da cabine com meia carga, ligado por cabos que passam por polias: é uma máquina de Atwood. O motor só precisa fornecer a diferença entre os pesos, e não o peso inteiro da cabine, o que reduz muito a potência necessária.
:::

:::curiosity George Atwood
O matemático inglês George Atwood construiu a máquina em 1784 para verificar experimentalmente as leis da queda dos corpos. Como a aceleração é muito menor que $g$ quando as massas são parecidas, o movimento é lento o bastante para ser medido com os relógios da época.
:::
