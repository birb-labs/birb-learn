---
title: Quilowatt-hora e conta de energia
---

:::text
## Potência e energia não são a mesma coisa

A **potência** diz com que rapidez a energia é transferida. A **energia** total transferida é a potência multiplicada pelo tempo:

$$E = P\cdot\Delta t$$

No SI, a energia é medida em joules ($1\ \text{J} = 1\ \text{W}\cdot\text{s}$). Para consumo elétrico, o joule é pequeno demais, e a conta de luz usa o **quilowatt-hora**:

$$1\ \text{kWh} = 1000\ \text{W}\cdot 3600\ \text{s} = 3{,}6\cdot 10^{6}\ \text{J}$$

Um erro frequente é tratar o kWh como unidade de potência. Ele é uma unidade de **energia**: um aparelho de $1\ \text{kW}$ ligado por $1\ \text{h}$ consome $1\ \text{kWh}$.
:::

:::text
## Como calcular o custo

1. Converta a potência para **quilowatts** (divida watts por $1000$).
2. Converta o tempo para **horas**.
3. Energia em kWh: $E = P_{\text{kW}}\cdot t_{\text{h}}$.
4. Custo: $E\cdot(\text{tarifa em R\$/kWh})$.

Se o aparelho funciona todos os dias, multiplique pelo número de dias do mês. Quando o aparelho tem rendimento $\eta$, a energia **consumida** da rede é a energia útil dividida por $\eta$.
:::

:::solved_exercise Exercício resolvido 1: chuveiro elétrico
Um chuveiro de $5\,000\ \text{W}$ é usado por $20\ \text{min}$ por dia durante $30$ dias. A tarifa é de $\text{R\$}\ 0{,}80$ por kWh. Qual é o custo mensal do chuveiro?
---resolution---
Tempo total: $20\cdot 30 = 600\ \text{min} = 10\ \text{h}$.

Energia: $E = 5\ \text{kW}\cdot 10\ \text{h} = 50\ \text{kWh}$.

Custo: $50\cdot 0{,}80 = \text{R\$}\ 40{,}00$.

**Resposta:** $\text{R\$}\ 40{,}00$.
:::

:::solved_exercise Exercício resolvido 2: bomba que enche uma caixa
Uma bomba com potência útil de $400\ \text{W}$ e rendimento de $50\%$ funciona por $3\ \text{h}$. Qual é a energia consumida da rede, em kWh?
---resolution---
Potência consumida: $P = \dfrac{400}{0{,}5} = 800\ \text{W} = 0{,}8\ \text{kW}$.

$$E = 0{,}8\cdot 3 = 2{,}4\ \text{kWh}$$

**Resposta:** $2{,}4\ \text{kWh}$.
:::

:::real_world_application Lendo a conta de luz
Na conta de luz, o consumo aparece em kWh e é a diferença entre duas leituras do medidor. Um aparelho de potência alta usado por pouco tempo pode consumir menos que um aparelho de potência baixa que fica ligado o dia inteiro: o que importa para o custo é o produto potência vezes tempo.
:::
