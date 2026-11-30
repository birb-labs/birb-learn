:::question hid-11 numeric medium hidro-stevin answer=250000 lessons=lei-de-stevin
Um lago está exposto à atmosfera, com $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$. Qual é a pressão absoluta, em pascais, em um ponto a $15\ \text{m}$ de profundidade? Use $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---hints---
- A pressão absoluta soma a pressão que atua na superfície e a pressão da coluna de líquido.
- Lei de Stevin: $p = p_0 + \mu\,g\,h$.
- Calcule $\mu\,g\,h = 1000\cdot 10\cdot 15$ e some $p_0$.
---resolution---
$$p = p_0 + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 15 = 1{,}0\cdot 10^5 + 1{,}5\cdot 10^5 = 2{,}5\cdot 10^5\ \text{Pa}$$

**Resposta:** $2{,}5\cdot 10^5\ \text{Pa}$.
---check---
1e5 + 1000 * 10 * 15
:::

:::question hid-12 numeric medium hidro-stevin answer=200000 lessons=lei-de-stevin
Um mergulhador desce de $5\ \text{m}$ para $25\ \text{m}$ de profundidade na água ($\mu = 1000\ \text{kg/m}^3$). De quanto aumenta a pressão sobre ele, em pascais? Use $g = 10\ \text{m/s}^2$.
---hints---
- Você não precisa da pressão na superfície: a lei de Stevin dá diretamente a diferença de pressão.
- $\Delta p = \mu\,g\,\Delta h$, com $\Delta h$ a diferença de profundidade.
- $\Delta h = 25 - 5 = 20\ \text{m}$. Multiplique por $\mu\,g = 10\,000$.
---resolution---
$$\Delta p = \mu\,g\,\Delta h = 1000\cdot 10\cdot (25 - 5) = 2{,}0\cdot 10^5\ \text{Pa}$$

**Resposta:** $2{,}0\cdot 10^5\ \text{Pa}$.
---check---
1000 * 10 * (25 - 5)
:::

:::question hid-13 numeric medium hidro-stevin answer=24000 lessons=lei-de-stevin
Em um tanque com óleo de massa específica $800\ \text{kg/m}^3$, um ponto $B$ está $3\ \text{m}$ abaixo de um ponto $A$. Qual é a diferença de pressão $p_B - p_A$, em pascais? Use $g = 10\ \text{m/s}^2$.
---hints---
- Os dois pontos estão no mesmo líquido em equilíbrio.
- $p_B - p_A = \mu\,g\,\Delta h$.
- $800\cdot 10 = 8000$. Multiplique por $3$.
---resolution---
$$p_B - p_A = \mu\,g\,\Delta h = 800\cdot 10\cdot 3 = 24\,000\ \text{Pa}$$

**Resposta:** $2{,}4\cdot 10^4\ \text{Pa}$.
---check---
800 * 10 * 3
:::

:::question hid-14 multiple_choice easy hidro-stevin lessons=lei-de-stevin
Dois pontos no interior de um mesmo líquido homogêneo em equilíbrio estão na mesma altura. Podemos afirmar que:
---options---
- [ ] o ponto mais próximo da parede tem maior pressão.
- [x] os dois pontos têm a mesma pressão.
- [ ] o ponto mais afastado do centro tem maior pressão.
- [ ] a pressão depende da massa do recipiente.
---hints---
- A lei de Stevin relaciona a diferença de pressão com a diferença de profundidade.
- $\Delta p = \mu\,g\,\Delta h$. O que acontece quando $\Delta h = 0$?
- Se a diferença de profundidade é nula, a diferença de pressão também é.
---resolution---
Pela lei de Stevin, $\Delta p = \mu\,g\,\Delta h$. Na mesma horizontal, $\Delta h = 0$, então $\Delta p = 0$: a pressão é a mesma. É por isso que a superfície de um líquido em repouso é horizontal.

**Resposta:** os dois pontos têm a mesma pressão.
:::

:::question hid-15 numeric medium hidro-stevin answer=800 lessons=aplicacoes-da-lei-de-stevin
Em um tubo em U aberto, há água ($1000\ \text{kg/m}^3$) e óleo, que não se misturam. Medidas a partir da superfície de separação, a coluna de água tem $16\ \text{cm}$ e a de óleo tem $20\ \text{cm}$. Qual é a massa específica do óleo, em $\text{kg/m}^3$?
---hints---
- Escolha o nível da superfície de separação: os pontos nesse nível, em um mesmo líquido contínuo, têm a mesma pressão.
- As pressões das duas colunas se igualam: $\mu_1\,h_1 = \mu_2\,h_2$.
- $1000\cdot 16 = \mu_{oleo}\cdot 20$. Isole $\mu_{oleo}$.
---resolution---
$$\mu_{agua}\,h_{agua} = \mu_{oleo}\,h_{oleo} \quad\Rightarrow\quad 1000\cdot 16 = \mu_{oleo}\cdot 20 \quad\Rightarrow\quad \mu_{oleo} = 800\ \text{kg/m}^3$$

**Resposta:** $800\ \text{kg/m}^3$.
---check---
1000 * 16 / 20
:::

:::question hid-16 numeric hard hidro-stevin answer=108000 lessons=aplicacoes-da-lei-de-stevin
Um manômetro de tubo em U aberto contém água. Um ramo está ligado a um recipiente com gás, e o nível da água no ramo aberto está $0{,}80\ \text{m}$ **acima** do nível no ramo do gás. Sendo $p_{atm} = 1{,}0\cdot 10^5\ \text{Pa}$, qual é a pressão do gás, em pascais? Use $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---hints---
- Se o líquido está mais alto no ramo aberto, o gás está empurrando o líquido com mais força do que a atmosfera.
- Então $p_{gas} = p_{atm} + \mu\,g\,h$.
- $\mu\,g\,h = 1000\cdot 10\cdot 0{,}80 = 8000$. Some a pressão atmosférica.
---resolution---
O nível mais alto no ramo aberto indica que o gás tem pressão **maior** que a atmosférica:

$$p_{gas} = p_{atm} + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 0{,}80 = 1{,}08\cdot 10^5\ \text{Pa}$$

**Resposta:** $1{,}08\cdot 10^5\ \text{Pa}$.
---check---
1e5 + 1000 * 10 * 0.80
:::

:::question hid-17 numeric medium hidro-stevin answer=200000 lessons=aplicacoes-da-lei-de-stevin
Uma caixa-d'água está $20\ \text{m}$ acima de uma torneira fechada. Qual é a pressão manométrica da água na torneira, em pascais? Use $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---hints---
- Com a torneira fechada, a água está em repouso, e a lei de Stevin vale.
- A pressão manométrica é a parte devida apenas à coluna de água: $\mu\,g\,h$.
- Multiplique $1000\cdot 10\cdot 20$.
---resolution---
$$p_{man} = \mu\,g\,h = 1000\cdot 10\cdot 20 = 2{,}0\cdot 10^5\ \text{Pa}$$

**Resposta:** $2{,}0\cdot 10^5\ \text{Pa}$.
---check---
1000 * 10 * 20
:::

:::question hid-18 numeric medium hidro-stevin answer=600000 lessons=lei-de-stevin
Qual é a pressão absoluta, em pascais, em um submarino a $50\ \text{m}$ de profundidade no mar? Use $p_0 = 1{,}0\cdot 10^5\ \text{Pa}$, $\mu = 1000\ \text{kg/m}^3$ e $g = 10\ \text{m/s}^2$.
---hints---
- Pressão absoluta é a total: a da atmosfera mais a do líquido.
- $p = p_0 + \mu\,g\,h$.
- $\mu\,g\,h = 1000\cdot 10\cdot 50 = 500\,000$. Falta somar $p_0$.
---resolution---
$$p = p_0 + \mu\,g\,h = 1{,}0\cdot 10^5 + 1000\cdot 10\cdot 50 = 1{,}0\cdot 10^5 + 5{,}0\cdot 10^5 = 6{,}0\cdot 10^5\ \text{Pa}$$

**Resposta:** $6{,}0\cdot 10^5\ \text{Pa}$.
---check---
1e5 + 1000 * 10 * 50
:::

:::question hid-19 true_false medium hidro-stevin answer=true lessons=lei-de-stevin
Verdadeiro ou falso: em um líquido em equilíbrio, a pressão aumenta linearmente com a profundidade, na razão $\mu\,g$ por metro.
---hints---
- Considere o gráfico da pressão em função da profundidade, dado pela lei de Stevin.
- $p = p_0 + \mu\,g\,h$ é uma função do primeiro grau em $h$.
- O coeficiente de $h$ é $\mu\,g$: cada metro a mais de profundidade acrescenta essa quantidade de pressão.
---resolution---
A lei de Stevin diz que $p = p_0 + \mu\,g\,h$. Em função de $h$, é uma reta com declive $\mu\,g$: a pressão cresce linearmente, e cada metro adicional de profundidade acrescenta $\mu\,g$ pascais (cerca de $10\,000\ \text{Pa}$ para a água).

**Resposta:** verdadeiro.
:::

:::question hid-20 ordering hard hidro-stevin lessons=aplicacoes-da-lei-de-stevin
Ordene as etapas para descobrir a massa específica de um líquido desconhecido em um tubo em U com água, na ordem em que devem ser feitas.
---options---
- Marcar a superfície de separação entre os dois líquidos.
- Medir a altura de cada coluna acima dessa superfície.
- Igualar as pressões no nível da superfície de separação: $\mu_1\,h_1 = \mu_2\,h_2$.
- Isolar a massa específica desconhecida e calcular.
---hints---
- Primeiro é preciso definir onde as pressões serão comparadas.
- Antes de equacionar, você precisa dos dados medidos. Depois vem a equação e, por último, a conta.
- A ordem é: marcar o nível de comparação, medir, escrever a igualdade de pressões e só então isolar a incógnita.
---resolution---
Primeiro se identifica o nível de comparação (a superfície de separação), depois se medem as alturas das duas colunas, em seguida se iguala a pressão nesse nível ($\mu_1\,h_1 = \mu_2\,h_2$) e, por fim, isola-se a massa específica desconhecida.
:::
