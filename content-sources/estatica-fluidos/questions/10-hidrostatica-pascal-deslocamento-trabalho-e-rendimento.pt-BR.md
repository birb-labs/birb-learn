:::question pas-49 numeric easy hidro-pascal answer=3 lessons=principio-de-pascal
Em uma prensa hidráulica, o êmbolo menor tem $2\ \text{cm}^2$ e o maior tem $20\ \text{cm}^2$. Se o êmbolo menor desce $30\ \text{cm}$, quantos centímetros sobe o êmbolo maior?
---hints---
- O volume de líquido que sai de um cilindro entra no outro.
- $A_1\,d_1 = A_2\,d_2$.
- $d_2 = 30\cdot 2/20$.
---resolution---
O líquido é incompressível, então o volume deslocado é o mesmo:

$$d_2 = d_1\cdot\frac{A_1}{A_2} = 30\cdot\frac{2}{20} = 3\ \text{cm}$$

**Resposta:** $3\ \text{cm}$.
---check---
30 * 2 / 20
:::

:::question pas-50 numeric easy hidro-pascal answer=20 lessons=principio-de-pascal
A área do êmbolo maior de uma prensa é $10$ vezes a do menor. Para o êmbolo maior subir $2\ \text{cm}$, quantos centímetros deve descer o êmbolo menor?
---hints---
- O volume deslocado é igual nos dois lados.
- $A_1\,d_1 = A_2\,d_2$.
- $d_1 = d_2\cdot A_2/A_1 = 2\cdot 10$.
---resolution---
$$d_1 = d_2\cdot\frac{A_2}{A_1} = 2\cdot 10 = 20\ \text{cm}$$

**Resposta:** $20\ \text{cm}$.
---check---
2 * 10
:::

:::question pas-51 multiple_choice easy hidro-pascal lessons=principio-de-pascal
Em uma prensa hidráulica ideal, qual grandeza é igual para os dois êmbolos?
---options---
- [ ] O deslocamento.
- [ ] A força.
- [x] O volume de líquido deslocado.
- [ ] A área.
---hints---
- O líquido é incompressível.
- O que sai de um cilindro entra no outro.
- Volume é área vezes deslocamento.
---resolution---
O líquido não se comprime, então o volume que o êmbolo menor desloca ($A_1\,d_1$) é igual ao que o maior recebe ($A_2\,d_2$). Forças, áreas e deslocamentos são diferentes entre os êmbolos.

**Resposta:** o volume de líquido deslocado.
:::

:::question pas-52 true_false easy hidro-pascal answer=true lessons=principio-de-pascal
Verdadeiro ou falso: em uma prensa hidráulica ideal, o êmbolo de maior área se desloca menos do que o êmbolo de menor área.
---hints---
- Use $A_1\,d_1 = A_2\,d_2$.
- Se $A_2 > A_1$, o que acontece com $d_2$ em relação a $d_1$?
- $d_2 = d_1\cdot A_1/A_2$ e a razão $A_1/A_2$ é menor que $1$.
---resolution---
$d_2 = d_1\cdot\dfrac{A_1}{A_2}$. Como $A_2 > A_1$, o fator é menor que $1$ e $d_2 < d_1$: o êmbolo maior se desloca menos. A força maior é "paga" com um deslocamento menor.

**Resposta:** verdadeiro.
:::

:::question pas-53 numeric easy hidro-pascal answer=50 lessons=principio-de-pascal
O êmbolo menor de um sistema hidráulico tem área de $5\ \text{cm}^2$ e desce $10\ \text{cm}$. Que volume de líquido, em $\text{cm}^3$, ele desloca?
---hints---
- O volume deslocado é a área vezes o deslocamento.
- $V = A_1\,d_1$.
- Multiplique $5$ por $10$.
---resolution---
$$V = A_1\,d_1 = 5\cdot 10 = 50\ \text{cm}^3$$

Esse é também o volume que entra sob o êmbolo maior.

**Resposta:** $50\ \text{cm}^3$.
---check---
5 * 10
:::

:::question pas-54 numeric easy hidro-pascal answer=10 lessons=principio-de-pascal,trabalho
Uma força constante de $20\ \text{N}$ empurra o êmbolo menor de uma prensa por $0{,}50\ \text{m}$ no sentido da força. Qual é o trabalho realizado por essa força, em joules?
---hints---
- Trabalho de uma força constante paralela ao deslocamento.
- $W = F\,d$.
- Multiplique $20$ por $0{,}50$.
---resolution---
$$W_1 = F_1\,d_1 = 20\cdot 0{,}50 = 10\ \text{J}$$

**Resposta:** $10\ \text{J}$.
---check---
20 * 0.50
:::

:::question pas-55 numeric medium hidro-pascal answer=1 lessons=principio-de-pascal,trabalho
Em uma prensa hidráulica ideal, uma força de $50\ \text{N}$ desloca o êmbolo menor por $0{,}40\ \text{m}$ e equilibra uma força de $2000\ \text{N}$ no êmbolo maior. Qual é o deslocamento do êmbolo maior, em centímetros?
---hints---
- Em uma prensa ideal, o trabalho se conserva.
- $F_1\,d_1 = F_2\,d_2$.
- $d_2 = 50\cdot 0{,}40/2000$ em metros.
---resolution---
$$d_2 = \frac{F_1\,d_1}{F_2} = \frac{50\cdot 0{,}40}{2000} = 0{,}010\ \text{m} = 1\ \text{cm}$$

Confirmação: $W_1 = 20\ \text{J}$ e $W_2 = 2000\cdot 0{,}010 = 20\ \text{J}$.

**Resposta:** $1\ \text{cm}$.
---check---
50 * 0.40 / 2000 * 100
:::

:::question pas-56 numeric medium hidro-pascal answer=2000 lessons=principio-de-pascal,trabalho
Um elevador hidráulico ideal ergue um carro de $1000\ \text{kg}$ por $0{,}20\ \text{m}$. Qual é o trabalho, em joules, realizado pela força aplicada ao êmbolo menor? Use $g = 10\ \text{m/s}^2$.
---hints---
- Em uma prensa ideal, o trabalho no êmbolo menor é igual ao trabalho no maior.
- O trabalho no êmbolo maior é o do peso do carro: $P\,h$.
- $P = 10\,000\ \text{N}$.
---resolution---
No êmbolo maior: $W_2 = P\,h = 1000\cdot 10\cdot 0{,}20 = 2000\ \text{J}$.

Em uma prensa ideal, $W_1 = W_2$.

**Resposta:** $2000\ \text{J}$.
---check---
1000 * 10 * 0.20
:::

:::question pas-57 numeric medium hidro-pascal answer=2 lessons=principio-de-pascal
Em um elevador hidráulico, a área do êmbolo maior é $40$ vezes a do menor. Para erguer a carga $5{,}0\ \text{cm}$, quantos metros deve descer o êmbolo menor?
---hints---
- O volume deslocado se conserva.
- $d_1 = d_2\cdot A_2/A_1$.
- $d_1 = 5{,}0\cdot 40\ \text{cm}$. Converta para metros.
---resolution---
$$d_1 = d_2\cdot\frac{A_2}{A_1} = 5{,}0\cdot 40 = 200\ \text{cm} = 2{,}0\ \text{m}$$

**Resposta:** $2\ \text{m}$.
---check---
5.0 * 40 / 100
:::

:::question pas-58 numeric medium hidro-pascal answer=100 lessons=principio-de-pascal
Em um macaco hidráulico, a área do êmbolo maior é $20$ vezes a do menor. A cada bombeada, o êmbolo menor desce $2{,}0\ \text{cm}$. Supondo um sistema ideal, quantas bombeadas são necessárias para erguer a carga $10\ \text{cm}$?
---hints---
- Calcule quanto o êmbolo maior sobe a cada bombeada.
- $d_2 = d_1\cdot A_1/A_2$.
- Cada bombeada ergue $2{,}0/20 = 0{,}10\ \text{cm}$.
---resolution---
Por bombeada: $d_2 = 2{,}0\cdot\dfrac{1}{20} = 0{,}10\ \text{cm}$.

Número de bombeadas: $\dfrac{10}{0{,}10} = 100$.

**Resposta:** $100$ bombeadas.
---check---
10 / (2.0 / 20)
:::

:::question pas-59 numeric medium hidro-pascal answer=30 lessons=principio-de-pascal
Em uma prensa hidráulica, o êmbolo menor desce $15\ \text{cm}$ enquanto o maior sobe $0{,}50\ \text{cm}$. Qual é a razão $F_2/F_1$ entre as forças nos êmbolos, supondo um sistema ideal?
---hints---
- A razão dos deslocamentos é igual à razão das áreas, ao contrário.
- $F_2/F_1 = A_2/A_1 = d_1/d_2$.
- Divida $15$ por $0{,}50$.
---resolution---
De $A_1\,d_1 = A_2\,d_2$ vem $\dfrac{A_2}{A_1} = \dfrac{d_1}{d_2} = \dfrac{15}{0{,}50} = 30$.

Como $F_2/F_1 = A_2/A_1$:

**Resposta:** $30$.
---check---
15 / 0.50
:::

:::question pas-60 numeric medium hidro-pascal answer=600 lessons=principio-de-pascal,potencia
Um elevador hidráulico ideal ergue um carro de $1200\ \text{kg}$ por $1{,}5\ \text{m}$ em $30\ \text{s}$. Qual é a potência útil, em watts, transferida ao carro? Use $g = 10\ \text{m/s}^2$.
---hints---
- Potência é o trabalho dividido pelo tempo.
- O trabalho útil é a energia potencial ganha: $m\,g\,h$.
- $W = 1200\cdot 10\cdot 1{,}5 = 18\,000\ \text{J}$.
---resolution---
$$W = m\,g\,h = 1200\cdot 10\cdot 1{,}5 = 18\,000\ \text{J}$$

$$P = \frac{W}{\Delta t} = \frac{18\,000}{30} = 600\ \text{W}$$

**Resposta:** $600\ \text{W}$.
---check---
1200 * 10 * 1.5 / 30
:::

:::question pas-61 numeric medium hidro-pascal answer=8000 lessons=principio-de-pascal,rendimento
Uma prensa hidráulica real tem rendimento de $80\%$. O trabalho realizado sobre o êmbolo menor é de $500\ \text{J}$. Que força constante, em newtons, atua sobre o êmbolo maior, que se desloca $0{,}050\ \text{m}$?
---hints---
- O rendimento é a razão entre o trabalho útil e o trabalho fornecido.
- $W_{util} = 0{,}80\cdot 500\ \text{J}$.
- $F_2 = W_{util}/d_2$.
---resolution---
$W_{util} = 0{,}80\cdot 500 = 400\ \text{J}$.

$$F_2 = \frac{W_{util}}{d_2} = \frac{400}{0{,}050} = 8000\ \text{N}$$

**Resposta:** $8000\ \text{N}$.
---check---
500 * 0.80 / 0.050
:::

:::question pas-62 multiple_choice medium hidro-pascal lessons=principio-de-pascal,rendimento
Em uma prensa hidráulica real, o rendimento é menor que $100\%$. Isso significa que, em relação ao caso ideal:
---options---
- [ ] o trabalho no êmbolo maior é maior que o trabalho no menor.
- [x] o trabalho no êmbolo maior é menor que o trabalho no menor, pois parte da energia se dissipa.
- [ ] a pressão não se transmite ao êmbolo maior.
- [ ] o volume de líquido deslocado não se conserva.
---hints---
- Há atrito nas vedações e nas paredes.
- Energia não é criada: ela pode ser dissipada.
- Rendimento é $W_{util}/W_{fornecido}$.
---resolution---
Parte do trabalho fornecido é dissipada por atrito (vedações, viscosidade do óleo) e vazamentos. O trabalho útil no êmbolo maior fica menor que o trabalho aplicado no menor: $\eta = \dfrac{W_2}{W_1} < 1$.

**Resposta:** o trabalho no êmbolo maior é menor que o trabalho no menor.
:::

:::question pas-63 numeric hard hidro-pascal answer=80 lessons=principio-de-pascal,rendimento
Em uma prensa, uma força de $100\ \text{N}$ desloca o êmbolo menor por $0{,}60\ \text{m}$. No êmbolo maior, a força exercida é $4000\ \text{N}$ e o deslocamento é $0{,}012\ \text{m}$. Qual é o rendimento da prensa, em porcentagem?
---hints---
- Rendimento é o trabalho útil dividido pelo fornecido.
- Calcule $W_1 = F_1\,d_1$ e $W_2 = F_2\,d_2$.
- $W_1 = 60\ \text{J}$ e $W_2 = 48\ \text{J}$.
---resolution---
$W_1 = 100\cdot 0{,}60 = 60\ \text{J}$ (fornecido) e $W_2 = 4000\cdot 0{,}012 = 48\ \text{J}$ (útil).

$$\eta = \frac{W_2}{W_1} = \frac{48}{60} = 0{,}80 = 80\%$$

**Resposta:** $80\%$.
---check---
4000 * 0.012 / (100 * 0.60) * 100
:::

:::question pas-64 numeric hard hidro-pascal answer=2000 lessons=principio-de-pascal
Dois sistemas hidráulicos ideais são ligados em série: o êmbolo maior do primeiro empurra o êmbolo menor do segundo. O primeiro multiplica a força por $10$ e o segundo, por $5$. Que força, em newtons, atua no êmbolo maior do segundo sistema, se $40\ \text{N}$ são aplicados ao menor do primeiro?
---hints---
- A força que sai do primeiro sistema entra no segundo.
- Os ganhos de força se multiplicam.
- $40\cdot 10 = 400\ \text{N}$ saem do primeiro estágio.
---resolution---
Primeiro estágio: $F = 40\cdot 10 = 400\ \text{N}$.

Segundo estágio: $F = 400\cdot 5 = 2000\ \text{N}$.

O ganho total é $10\cdot 5 = 50$.

**Resposta:** $2000\ \text{N}$.
---check---
40 * 10 * 5
:::

:::question pas-65 numeric hard hidro-pascal answer=1 lessons=principio-de-pascal
Na associação de dois estágios do exercício anterior (ganhos de força $10$ e $5$), o êmbolo menor do primeiro estágio desce $0{,}50\ \text{m}$. Quantos centímetros sobe o êmbolo maior do segundo estágio?
---hints---
- O deslocamento é dividido pelo mesmo fator pelo qual a força é multiplicada, em cada estágio.
- Ganho total de força: $10\cdot 5 = 50$.
- $d_{final} = 0{,}50/50$ em metros.
---resolution---
O ganho total de força é $50$, então o deslocamento é dividido por $50$:

$$d_{final} = \frac{0{,}50}{50} = 0{,}010\ \text{m} = 1\ \text{cm}$$

**Resposta:** $1\ \text{cm}$.
---check---
0.50 / (10 * 5) * 100
:::

:::question pas-66 numeric hard hidro-pascal answer=600 lessons=principio-de-pascal,rendimento
Um elevador hidráulico tem o êmbolo maior com área $20$ vezes a do menor e rendimento de $75\%$. Ele ergue um carro de $900\ \text{kg}$ por $0{,}10\ \text{m}$. Que força constante, em newtons, deve ser aplicada ao êmbolo menor? Use $g = 10\ \text{m/s}^2$.
---hints---
- Calcule o trabalho útil, ou seja, o ganho de energia potencial do carro.
- O trabalho fornecido é $W_{util}/\eta$, e o êmbolo menor desce $d_1 = 20\cdot 0{,}10\ \text{m}$.
- $F_1 = W_{fornecido}/d_1$.
---resolution---
Trabalho útil: $W_{util} = m\,g\,h = 900\cdot 10\cdot 0{,}10 = 900\ \text{J}$.

Trabalho fornecido: $W_1 = \dfrac{900}{0{,}75} = 1200\ \text{J}$.

Deslocamento do êmbolo menor: $d_1 = 20\cdot 0{,}10 = 2{,}0\ \text{m}$.

$$F_1 = \frac{W_1}{d_1} = \frac{1200}{2{,}0} = 600\ \text{N}$$

No caso ideal seriam $9000/20 = 450\ \text{N}$; a perda de $25\%$ eleva a força necessária.

**Resposta:** $600\ \text{N}$.
---check---
900 * 10 * 0.10 / 0.75 / (20 * 0.10)
:::

:::question pas-67 numeric hard hidro-pascal answer=0.4 lessons=principio-de-pascal
Os êmbolos circulares de uma prensa têm diâmetros de $5\ \text{cm}$ e $25\ \text{cm}$. O êmbolo menor desce $10\ \text{cm}$. Quantos centímetros sobe o maior?
---hints---
- A razão das áreas é o quadrado da razão dos diâmetros.
- $d_2 = d_1\cdot(d_{m1}/d_{m2})^2$, em que $d_m$ é o diâmetro.
- $(25/5)^2 = 25$.
---resolution---
$$\frac{A_2}{A_1} = \left(\frac{25}{5}\right)^2 = 25 \quad\Rightarrow\quad d_2 = \frac{d_1}{25} = \frac{10}{25} = 0{,}40\ \text{cm}$$

**Resposta:** $0{,}40\ \text{cm}$.
---check---
10 * (5 / 25) ** 2
:::

:::question pas-68 numeric hard hidro-pascal answer=0.8 lessons=principio-de-pascal
Em um sistema hidráulico, o êmbolo menor tem diâmetro de $2\ \text{cm}$ e desce $20\ \text{cm}$. O maior tem diâmetro de $10\ \text{cm}$. Adotando $\pi = 3$, quantos centímetros sobe o êmbolo maior?
---hints---
- Calcule o volume deslocado pelo êmbolo menor.
- $A = \pi d^2/4$. Com $\pi = 3$: $A_1 = 3\ \text{cm}^2$ e $A_2 = 75\ \text{cm}^2$.
- $V = 3\cdot 20 = 60\ \text{cm}^3$ e $d_2 = V/A_2$.
---resolution---
$A_1 = \dfrac{3\cdot 2^2}{4} = 3\ \text{cm}^2$ e $A_2 = \dfrac{3\cdot 10^2}{4} = 75\ \text{cm}^2$.

Volume deslocado: $V = A_1\,d_1 = 3\cdot 20 = 60\ \text{cm}^3$.

$$d_2 = \frac{V}{A_2} = \frac{60}{75} = 0{,}80\ \text{cm}$$

**Resposta:** $0{,}80\ \text{cm}$.
---check---
(3 * 2 ** 2 / 4 * 20) / (3 * 10 ** 2 / 4)
:::

:::question pas-69 matching medium hidro-pascal lessons=principio-de-pascal
Associe cada grandeza de uma prensa hidráulica ideal à relação que a descreve.
---pairs---
- Pressão nos dois êmbolos ||| $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$
- Volume de líquido deslocado ||| $A_1\,d_1 = A_2\,d_2$
- Trabalho nos dois êmbolos ||| $F_1\,d_1 = F_2\,d_2$
- Ganho de força ||| $\dfrac{F_2}{F_1} = \dfrac{A_2}{A_1}$
---hints---
- Pressão é força por área.
- O líquido é incompressível, então o volume se conserva.
- O trabalho é força vezes deslocamento, e a prensa ideal não cria nem perde energia.
---resolution---
- **Pressão:** é a mesma nos dois êmbolos, $F_1/A_1 = F_2/A_2$.
- **Volume:** o que sai de um cilindro entra no outro, $A_1\,d_1 = A_2\,d_2$.
- **Trabalho:** em uma prensa ideal, $F_1\,d_1 = F_2\,d_2$.
- **Ganho de força:** a razão das forças é a razão das áreas.
:::

:::question pas-70 ordering medium hidro-pascal lessons=principio-de-pascal
Ordene as etapas para descobrir quanto sobe o êmbolo maior de uma prensa quando o menor desce uma distância conhecida, na ordem em que devem ser feitas.
---options---
- Calcular o volume de líquido deslocado pelo êmbolo menor: $A_1\,d_1$.
- Admitir que o líquido é incompressível, de modo que o volume se conserva.
- Igualar esse volume a $A_2\,d_2$.
- Isolar $d_2$ e calcular.
---hints---
- Comece pelo que é conhecido: a descida do êmbolo menor.
- Em seguida, justifique por que o volume se conserva.
- A última etapa é sempre isolar a incógnita.
---resolution---
Calcula-se o volume deslocado no êmbolo menor, aceita-se que ele se conserva (líquido incompressível), iguala-se ao volume $A_2\,d_2$ no êmbolo maior e isola-se $d_2$.
:::

:::question pas-71 multiple_response hard hidro-pascal lessons=principio-de-pascal,rendimento
Sobre o rendimento de uma prensa hidráulica real, marque todas as afirmações **corretas**.
---options---
- [x] O rendimento é a razão entre o trabalho útil no êmbolo maior e o trabalho fornecido ao menor.
- [x] Para erguer a mesma carga, a força necessária no êmbolo menor é maior que no caso ideal.
- [ ] O rendimento pode ser maior que $100\%$ se as áreas dos êmbolos forem bem escolhidas.
- [ ] O atrito aumenta o trabalho útil realizado sobre a carga.
---hints---
- Rendimento compara energia útil com energia fornecida.
- Com perdas, é preciso fornecer mais energia para obter o mesmo resultado.
- Nenhuma máquina cria energia, e o atrito dissipa energia.
---resolution---
O rendimento é $\eta = W_{util}/W_{fornecido}$ e é sempre menor que $1$ em uma máquina real, pois nenhuma máquina cria energia e o atrito a dissipa. Para a mesma carga e a mesma elevação, é preciso fornecer mais trabalho; como o curso do êmbolo menor é o mesmo, a força $F_1$ necessária é maior que a do caso ideal.

**Resposta:** as duas primeiras afirmações.
:::
