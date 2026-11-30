---
title: Quantidade de Movimento
---

:::text
## O "tamanho" de um movimento

Por que é muito mais difícil parar um caminhão do que uma bicicleta na mesma velocidade? E por que uma bala, mesmo com massa pequena, causa estragos sérios? Em ambos os casos, o que importa é uma combinação de **massa** e **velocidade**. Essa grandeza é a **quantidade de movimento** (ou **momento linear**) de um corpo:

$$\vec Q = m\,\vec v$$

- É uma grandeza **vetorial**, com a mesma direção e sentido da velocidade.
- A unidade no SI é o $\text{kg}\cdot\text{m/s}$.
- Corpo em repouso tem $Q = 0$.
- Dependendo do referencial, a velocidade muda, e a quantidade de movimento também.

A quantidade de movimento de um **sistema** de corpos é a **soma vetorial** das quantidades de movimento de cada um:

$$\vec Q_{sist} = \vec Q_1 + \vec Q_2 + \dots = m_1\vec v_1 + m_2\vec v_2 + \dots$$

Em um problema unidimensional, usamos sinais: positivo para um sentido escolhido e negativo para o oposto.
:::

:::solved_exercise Exercício resolvido 1: a quantidade de movimento de um carro
Um carro de $1200\ \text{kg}$ viaja a $72\ \text{km/h}$. Qual é o módulo da sua quantidade de movimento?
---resolution---
Convertendo a velocidade: $72\ \text{km/h} = \dfrac{72}{3{,}6} = 20\ \text{m/s}$.

$$Q = m\,v = 1200\cdot 20 = 24\,000\ \text{kg}\cdot\text{m/s}$$

**Resposta:** $2{,}4\cdot 10^4\ \text{kg}\cdot\text{m/s}$.
:::

:::solved_exercise Exercício resolvido 2: sistema com sentidos opostos
Dois patinadores se movem em linha reta sobre o gelo, em sentidos opostos: um de $2\ \text{kg}$ a $3\ \text{m/s}$ para a direita e outro de $4\ \text{kg}$ a $1{,}5\ \text{m/s}$ para a esquerda. Qual é a quantidade de movimento do sistema?
---resolution---
Adotando a direita como positiva:

$$Q_{sist} = m_1v_1 + m_2v_2 = 2\cdot 3 + 4\cdot(-1{,}5) = 6 - 6 = 0$$

**Resposta:** $0$. Mesmo com os dois corpos em movimento, as quantidades de movimento se cancelam.
:::

:::text
## Quantidade de movimento e energia cinética

Quantidade de movimento e energia cinética descrevem o movimento de modo diferente:

| Grandeza | Fórmula | Tipo | Pode ser negativa? |
|---|---|---|---|
| Quantidade de movimento | $Q = m\,v$ | vetorial | sim (depende do sentido) |
| Energia cinética | $E_c = \dfrac{m\,v^2}{2}$ | escalar | não |

As duas se relacionam por:

$$E_c = \frac{Q^2}{2m}$$

Isso mostra que, para a mesma quantidade de movimento, o corpo de menor massa tem a maior energia cinética. É também o motivo de a quantidade de movimento se conservar em colisões em que a energia cinética **não** se conserva.
:::

:::solved_exercise Exercício resolvido 3: da quantidade de movimento à energia
Um corpo de $5\ \text{kg}$ tem quantidade de movimento de módulo $10\ \text{kg}\cdot\text{m/s}$. Calcule sua velocidade e sua energia cinética.
---resolution---
$$v = \frac{Q}{m} = \frac{10}{5} = 2\ \text{m/s}$$

$$E_c = \frac{Q^2}{2m} = \frac{10^2}{2\cdot 5} = \frac{100}{10} = 10\ \text{J}$$

Conferência: $\dfrac{m\,v^2}{2} = \dfrac{5\cdot 2^2}{2} = 10\ \text{J}$.

**Resposta:** $v = 2\ \text{m/s}$ e $E_c = 10\ \text{J}$.
:::

:::text
## A segunda lei de Newton na forma original

Newton enunciou a sua segunda lei em termos da quantidade de movimento: a força resultante é a **taxa de variação** da quantidade de movimento.

$$\vec F_R = \frac{\Delta\vec Q}{\Delta t}$$

Para uma massa constante, $\Delta\vec Q = m\,\Delta\vec v$, e a expressão recai na forma conhecida $\vec F_R = m\,\vec a$. A forma com $\Delta\vec Q$ é mais geral: vale também quando a massa varia (como em um foguete) e se conecta diretamente ao impulso, que veremos a seguir.
:::

:::real_world_application Por que a bala é perigosa
Uma bala de $10\ \text{g}$ a $400\ \text{m/s}$ tem $Q = 4\ \text{kg}\cdot\text{m/s}$, mas uma bola de futebol de $0{,}43\ \text{kg}$ a $20\ \text{m/s}$ tem $Q = 8{,}6\ \text{kg}\cdot\text{m/s}$, maior. No entanto, a bala é muito mais perigosa. A razão está na energia e na área: a bala tem $E_c = 800\ \text{J}$ concentrados em uma área minúscula, enquanto a bola tem $86\ \text{J}$ espalhados em uma área grande. A quantidade de movimento diz quanto "empurrão" o corpo transmite, e a energia cinética e a área dizem o quanto de estrago ele faz.
:::

:::curiosity Quantidade de movimento e a luz
Mesmo a luz, que não tem massa, transporta quantidade de movimento. Por isso um feixe de luz muito intenso exerce uma pequena **pressão de radiação**. Essa ideia é a base das velas solares: espaçonaves com enormes velas refletoras que são impulsionadas lentamente pela luz do Sol, sem combustível.
:::
