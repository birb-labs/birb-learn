:::question ep-01 numeric easy energia-potencial answer=120
Um vaso de $3\ \text{kg}$ está sobre um muro de $4\ \text{m}$ de altura. Adotando o solo como nível de referência e $g = 10\ \text{m/s}^2$, qual é a energia potencial gravitacional do vaso, em joules?
---hints---
- A energia potencial gravitacional depende da massa, da gravidade e da altura em relação a um nível de referência.
- Use $E_{pg} = m\,g\,h$ com $h$ medida a partir do solo.
- Multiplique os três valores: massa, $g$ e altura.
---resolution---
$$E_{pg} = m\,g\,h = 3 \times 10 \times 4 = 120\ \text{J}$$

**Resposta:** $120\ \text{J}$.
:::

:::question ep-02 multiple_choice easy energia-potencial
Qual das forças abaixo é **conservativa**?
---options---
- [ ] Atrito cinético.
- [ ] Resistência do ar.
- [x] Peso.
- [ ] Força muscular de uma pessoa empurrando um carrinho.
---hints---
- Uma força é conservativa quando o trabalho dela não depende do caminho percorrido.
- Compare as forças listadas: em quais delas o trabalho depende só dos pontos inicial e final?
- O trabalho de uma das forças depende apenas do desnível entre os pontos; as outras dissipam energia e dependem do trajeto.
---resolution---
Uma força é conservativa quando o seu trabalho entre dois pontos **não depende do caminho** (e é nulo em um caminho fechado). O **peso** tem essa propriedade: $W_P = m g (h_i - h_f)$ só depende das alturas inicial e final.

O atrito e a resistência do ar dependem do caminho (quanto mais longo, mais energia dissipam), e a força muscular depende de como a pessoa age. São não conservativas.

**Resposta:** Peso.
:::

:::question ep-03 true_false easy energia-potencial answer=false
O trabalho realizado pelo peso de um corpo depende da trajetória seguida entre o ponto inicial e o ponto final.
---hints---
- Pense no peso: o trabalho dele muda se o corpo descer por uma escada ou por uma rampa, entre os mesmos pontos?
- O trabalho do peso é $m\,g\,(h_i - h_f)$. Quais grandezas aparecem nessa expressão?
- Veja se o formato do caminho aparece na fórmula. Se não aparece, o que isso diz sobre a dependência da trajetória?
---resolution---
**Falso.** O peso é uma força **conservativa**: o seu trabalho depende apenas do desnível entre o ponto inicial e o final,

$$W_P = m\,g\,(h_i - h_f),$$

não importando se o corpo desceu na vertical, por uma rampa ou por uma escada.
:::

:::question ep-04 numeric medium energia-potencial answer=140
Uma bola de $2\ \text{kg}$ cai de uma altura de $12\ \text{m}$ até uma altura de $5\ \text{m}$. Adote $g = 10\ \text{m/s}^2$. Qual é o trabalho realizado pelo peso nesse trecho, em joules?
---hints---
- Compare as alturas inicial e final: a bola desce, então o peso ajuda o movimento.
- Use $W_P = m\,g\,(h_i - h_f)$.
- Subtraia as alturas ($12 - 5$) e multiplique por $m\,g$.
---resolution---
Pelo teorema da energia potencial (ou diretamente pela fórmula do trabalho do peso):

$$W_P = m\,g\,(h_i - h_f) = 2 \times 10 \times (12 - 5) = 2 \times 10 \times 7 = 140\ \text{J}$$

O trabalho é **positivo** porque a bola desceu (o peso tem o mesmo sentido do deslocamento vertical).

**Resposta:** $140\ \text{J}$.
:::

:::question ep-05 multiple_choice medium energia-potencial
Um bloco de $5\ \text{kg}$ desce uma rampa de $10\ \text{m}$ de comprimento, cujo topo está a $6\ \text{m}$ de altura em relação à base. Com $g = 10\ \text{m/s}^2$, o trabalho do peso na descida completa é:
---options---
- [x] $300\ \text{J}$
- [ ] $400\ \text{J}$
- [ ] $500\ \text{J}$
- [ ] $800\ \text{J}$
---hints---
- O trabalho do peso não depende do comprimento da rampa.
- O que importa é o desnível entre o topo e a base: $W_P = m\,g\,h$.
- Use a altura de $6\ \text{m}$, e não o comprimento de $10\ \text{m}$, na fórmula.
---resolution---
O trabalho do peso depende apenas do **desnível**, não do comprimento da rampa:

$$W_P = m\,g\,h = 5 \times 10 \times 6 = 300\ \text{J}$$

O valor $500\ \text{J}$ aparece se usarmos, por engano, o comprimento da rampa ($10\ \text{m}$) no lugar da altura.

**Resposta:** $300\ \text{J}$.
:::

:::question ep-06 numeric easy energia-potencial answer=10
Uma mola de constante elástica $k = 500\ \text{N/m}$ está comprimida $20\ \text{cm}$. Qual é a energia potencial elástica armazenada, em joules?
---hints---
- Converta a deformação para metros antes de usar a fórmula.
- A energia armazenada em uma mola é $E_{pel} = \dfrac{k\,x^2}{2}$.
- Com $x = 0{,}2\ \text{m}$, eleve ao quadrado, multiplique por $k$ e divida por dois.
---resolution---
**Converter:** $x = 20\ \text{cm} = 0{,}2\ \text{m}$.

$$E_{pel} = \frac{k\,x^2}{2} = \frac{500 \times 0{,}2^2}{2} = \frac{500 \times 0{,}04}{2} = \frac{20}{2} = 10\ \text{J}$$

**Resposta:** $10\ \text{J}$.
:::

:::question ep-07 multiple_choice medium energia-potencial
Se a deformação de uma mola ideal dobra, a energia potencial elástica armazenada:
---options---
- [ ] dobra.
- [ ] fica três vezes maior.
- [x] fica quatro vezes maior.
- [ ] não muda, pois a constante elástica é a mesma.
---hints---
- Veja como a energia elástica depende da deformação $x$.
- Em $E_{pel} = \dfrac{k\,x^2}{2}$, a deformação aparece elevada ao quadrado.
- Troque $x$ por $2x$ e veja por quanto a energia é multiplicada. Não confunda com a força, que é $k\,x$.
---resolution---
$E_{pel} = \dfrac{k x^2}{2}$ é proporcional ao **quadrado** da deformação:

$$\frac{E_2}{E_1} = \left(\frac{2x}{x}\right)^2 = 4$$

A **força** elástica ($F = kx$) é que dobraria.

**Resposta:** fica quatro vezes maior.
:::

:::question ep-08 numeric medium energia-potencial answer=500
Uma mola ideal exerce uma força de $40\ \text{N}$ quando está deformada $8\ \text{cm}$. Qual é a sua constante elástica, em N/m?
---hints---
- Relacione a força da mola com a deformação dela.
- Lei de Hooke: $F = k\,x$, com $x$ em metros.
- Converta $8\ \text{cm}$ para metros e divida a força pela deformação.
---resolution---
**Lei de Hooke:** $F = k\,x$, com $x = 8\ \text{cm} = 0{,}08\ \text{m}$.

$$k = \frac{F}{x} = \frac{40}{0{,}08} = 500\ \text{N/m}$$

**Resposta:** $500\ \text{N/m}$.
:::

:::question ep-09 multiple_choice medium energia-potencial
O teorema da energia potencial afirma que o trabalho de uma força conservativa é igual a:
---options---
- [ ] a variação da energia cinética do corpo.
- [ ] a variação da energia potencial, $\Delta E_p = E_{p,f} - E_{p,i}$.
- [x] menos a variação da energia potencial, $-\Delta E_p = E_{p,i} - E_{p,f}$.
- [ ] a energia mecânica total do sistema.
---hints---
- Pense em como o trabalho de uma força conservativa se relaciona com a energia potencial.
- Quando um corpo cai, o peso realiza trabalho positivo e a energia potencial diminui.
- O sinal importa: o trabalho é igual ao negativo da variação da energia potencial.
---resolution---
**Teorema da energia potencial:**

$$W_{\text{conservativa}} = -\Delta E_p = E_{p,i} - E_{p,f}$$

Quando a força conservativa realiza trabalho positivo (um corpo caindo), a energia potencial **diminui**; quando realiza trabalho negativo (um corpo subindo), a energia potencial **aumenta**.

A primeira alternativa descreve o **teorema da energia cinética**, que usa o trabalho **total**.

**Resposta:** menos a variação da energia potencial, $-\Delta E_p = E_{p,i} - E_{p,f}$.
:::

:::question ep-10 numeric medium energia-potencial answer=6
Um livro de $0{,}5\ \text{kg}$ está numa prateleira a $2{,}0\ \text{m}$ do chão. Uma mesa da mesma sala tem $0{,}8\ \text{m}$ de altura. Adote $g = 10\ \text{m/s}^2$. Qual é a energia potencial gravitacional do livro, em joules, tomando o **tampo da mesa** como nível de referência?
---hints---
- A energia potencial depende do nível de referência escolhido.
- Agora o nível zero é o tampo da mesa: calcule a altura do livro em relação a ele.
- Subtraia a altura da mesa da altura da prateleira e use $E_{pg} = m\,g\,h$.
---resolution---
**Altura em relação à mesa:**

$$h = 2{,}0 - 0{,}8 = 1{,}2\ \text{m}$$

$$E_{pg} = m\,g\,h = 0{,}5 \times 10 \times 1{,}2 = 6\ \text{J}$$

Em relação ao chão, seriam $0{,}5 \times 10 \times 2 = 10\ \text{J}$: o valor depende da referência escolhida.

**Resposta:** $6\ \text{J}$.
:::

:::question ep-11 true_false medium energia-potencial answer=true
A energia potencial gravitacional de um corpo pode ser negativa.
---hints---
- Pense no que significa a altura $h$ na fórmula da energia potencial.
- A altura é medida a partir de um nível de referência que nós escolhemos.
- O que acontece com o sinal de $h$ se o corpo estiver abaixo desse nível?
---resolution---
**Verdadeiro.** Em $E_{pg} = m g h$, a altura $h$ é medida a partir de um **nível de referência** escolhido. Se o corpo estiver **abaixo** desse nível, $h < 0$ e $E_{pg} < 0$. Por exemplo, um objeto no fundo de um poço tem energia potencial negativa se a referência for a superfície. Isso não é um problema físico: só as **variações** de energia potencial têm significado, e elas não dependem da referência.
:::

:::question ep-12 multiple_choice hard energia-potencial
Uma barra homogênea de $2\ \text{m}$ de comprimento e $6\ \text{kg}$ está deitada no chão. Com $g = 10\ \text{m/s}^2$, o trabalho mínimo para colocá-la em pé, na vertical, é:
---options---
- [ ] $30\ \text{J}$
- [x] $60\ \text{J}$
- [ ] $120\ \text{J}$
- [ ] $240\ \text{J}$
---hints---
- Para um corpo extenso, o que sobe, em média, é o centro de massa.
- O trabalho mínimo é o aumento da energia potencial: $m\,g\,\Delta h_{cm}$.
- Em uma barra homogênea, o centro de massa fica no meio. Descubra quanto ele sobe ao colocar a barra em pé.
---resolution---
O trabalho mínimo é igual ao aumento da energia potencial gravitacional. Para um corpo extenso, usamos a altura do **centro de massa**, que numa barra homogênea fica no meio:

$$\Delta h_{cm} = \frac{2}{2} = 1\ \text{m}$$

$$W_{\text{mín}} = m\,g\,\Delta h_{cm} = 6 \times 10 \times 1 = 60\ \text{J}$$

O valor $120\ \text{J}$ aparece se usarmos o comprimento inteiro da barra (só a ponta sobe 2 m).

**Resposta:** $60\ \text{J}$.
:::

:::question ep-13 numeric medium energia-potencial answer=3
O gráfico da força elástica de uma mola em função da deformação é uma reta que passa pela origem e pelo ponto $(0{,}2\ \text{m};\ 30\ \text{N})$. Qual é a energia potencial elástica armazenada, em joules, quando a deformação é $0{,}2\ \text{m}$?
---hints---
- Em um gráfico $F \times x$, a energia armazenada está ligada a uma área.
- A figura sob a reta, da origem até o ponto dado, é um triângulo.
- Multiplique a base pela altura e divida por dois.
---resolution---
A energia armazenada é a **área sob o gráfico** $F \times x$, que aqui é um triângulo:

$$E_{pel} = \frac{\text{base} \times \text{altura}}{2} = \frac{0{,}2 \times 30}{2} = 3\ \text{J}$$

**Conferindo:** $k = \dfrac{30}{0{,}2} = 150\ \text{N/m}$ e $E_{pel} = \dfrac{150 \times 0{,}2^2}{2} = \dfrac{150 \times 0{,}04}{2} = 3\ \text{J}$.

**Resposta:** $3\ \text{J}$.
:::

:::question ep-14 multiple_response medium energia-potencial
Marque **todas** as forças **não conservativas**.
---options---
- [x] Atrito cinético entre um bloco e o chão.
- [x] Resistência do ar sobre um paraquedista.
- [ ] Peso de uma pedra.
- [ ] Força elástica de uma mola ideal.
---hints---
- Uma força não conservativa dissipa energia mecânica, transformando-a em outra forma.
- Pense em quais forças dependem do caminho e transformam energia em calor.
- O peso e a força elástica são conservativas. Procure as forças de oposição ao movimento: contato rugoso e fluido.
---resolution---
- **Atrito cinético** e **resistência do ar** são não conservativas (dissipativas): seu trabalho depende do caminho e, num caminho fechado, é negativo. Elas transformam energia mecânica em energia térmica.
- **Peso** e **força elástica** de uma mola ideal são conservativas: o trabalho só depende das posições inicial e final, e a cada uma delas associamos uma energia potencial ($m g h$ e $\frac{k x^2}{2}$).
:::

:::question ep-15 numeric hard energia-potencial answer=16
Uma mola de constante $k = 400\ \text{N/m}$ já está comprimida $10\ \text{cm}$. Qual é o trabalho, em joules, necessário para aumentar a compressão para $30\ \text{cm}$?
---hints---
- O trabalho necessário é a diferença entre a energia final e a inicial da mola.
- Calcule $E_{pel} = \dfrac{k\,x^2}{2}$ para $0{,}1\ \text{m}$ e para $0{,}3\ \text{m}$.
- Subtraia a energia da compressão menor da energia da compressão maior.
---resolution---
O trabalho necessário é a **variação** da energia elástica entre as duas deformações:

$$E_1 = \frac{400 \times 0{,}1^2}{2} = \frac{400 \times 0{,}01}{2} = 2\ \text{J} \qquad E_2 = \frac{400 \times 0{,}3^2}{2} = \frac{400 \times 0{,}09}{2} = 18\ \text{J}$$

$$W = E_2 - E_1 = 18 - 2 = 16\ \text{J}$$

Erro comum: calcular a energia de uma deformação de $20\ \text{cm}$ ($\frac{400 \times 0{,}04}{2} = 8\ \text{J}$). Como a energia depende de $x^2$, não podemos simplesmente subtrair as deformações.

**Resposta:** $16\ \text{J}$.
:::

:::question ep-16 multiple_choice medium energia-potencial
Uma caixa é arrastada sobre um piso horizontal de um ponto A até um ponto B e depois de volta até A. Sobre o trabalho total realizado nesse caminho fechado, é correto afirmar:
---options---
- [ ] O trabalho do peso é negativo e o do atrito é nulo.
- [x] O trabalho do peso é nulo e o do atrito é negativo.
- [ ] Os trabalhos do peso e do atrito são ambos nulos.
- [ ] Os trabalhos do peso e do atrito são ambos negativos.
---hints---
- Compare o trabalho de uma força conservativa e o de uma dissipativa em um caminho fechado.
- Em um caminho fechado, o trabalho de uma força conservativa tem um valor especial.
- O atrito se opõe ao movimento na ida e na volta. Que sinal tem o trabalho dele nos dois trechos?
---resolution---
- **Peso:** força conservativa. Em um caminho fechado, o trabalho é **nulo** (aqui, inclusive, o deslocamento é horizontal e o peso nem chega a realizar trabalho em nenhum trecho).
- **Atrito:** força dissipativa. Ele se opõe ao movimento **na ida e na volta**, então realiza trabalho negativo nos dois trechos, e o total é **negativo**.

Essa diferença é justamente o que caracteriza uma força como conservativa ou não.

**Resposta:** O trabalho do peso é nulo e o do atrito é negativo.
:::

:::question ep-17 numeric medium energia-potencial answer=48
Na Lua, onde $g = 1{,}6\ \text{m/s}^2$, um astronauta levanta uma caixa de $10\ \text{kg}$ a $3\ \text{m}$ de altura. Qual é o aumento da energia potencial gravitacional da caixa, em joules?
---hints---
- A gravidade na Lua é diferente da da Terra, e o enunciado fornece o valor.
- Use $\Delta E_{pg} = m\,g\,\Delta h$ com o $g$ da Lua.
- Multiplique $10\ \text{kg}$ por $1{,}6$ e pela altura de $3\ \text{m}$.
---resolution---
$$\Delta E_{pg} = m\,g\,\Delta h = 10 \times 1{,}6 \times 3 = 48\ \text{J}$$

Na Terra (com $g = 10\ \text{m/s}^2$), o mesmo levantamento exigiria $300\ \text{J}$.

**Resposta:** $48\ \text{J}$.
:::

:::question ep-18 multiple_choice hard energia-potencial
Um corpo de $3\ \text{kg}$ é pendurado numa mola vertical, que se estica $15\ \text{cm}$ até o equilíbrio. Com $g = 10\ \text{m/s}^2$, a energia potencial elástica armazenada na mola, no equilíbrio, é:
---options---
- [ ] $0{,}45\ \text{J}$
- [x] $2{,}25\ \text{J}$
- [ ] $4{,}5\ \text{J}$
- [ ] $22{,}5\ \text{J}$
---hints---
- Primeiro descubra a constante da mola; só depois calcule a energia.
- No equilíbrio, a força elástica iguala o peso: $k\,x = m\,g$.
- Com $k$ em mãos, use $E_{pel} = \dfrac{k\,x^2}{2}$ com $x$ em metros.
---resolution---
**1. Constante elástica**, pelo equilíbrio ($k x = m g$):

$$k = \frac{m g}{x} = \frac{3 \times 10}{0{,}15} = 200\ \text{N/m}$$

**2. Energia armazenada:**

$$E_{pel} = \frac{k x^2}{2} = \frac{200 \times 0{,}15^2}{2} = \frac{200 \times 0{,}0225}{2} = 2{,}25\ \text{J}$$

O valor $4{,}5\ \text{J}$ aparece se esquecermos o fator $\frac{1}{2}$.

**Resposta:** $2{,}25\ \text{J}$.
:::

:::question ep-19 true_false medium energia-potencial answer=false
Mudar o nível de referência altera a **variação** da energia potencial gravitacional de um corpo entre dois pontos.
---hints---
- Pense no que acontece com os valores de $E_{pg}$ quando mudamos o nível zero.
- Todos os valores são deslocados pela mesma constante.
- A variação é a diferença entre dois valores. O que acontece com uma diferença quando se soma a mesma constante aos dois?
---resolution---
**Falso.** Mudar a referência altera os **valores** de $E_{pg}$ em cada ponto (somando a mesma constante a todos eles), mas a **variação** entre dois pontos,

$$\Delta E_{pg} = m\,g\,(h_f - h_i),$$

depende só do desnível entre eles, que é o mesmo em qualquer referência.
:::

:::question ep-20 ordering medium energia-potencial
Ordene os corpos da **menor** para a **maior** energia potencial gravitacional em relação ao solo ($g = 10\ \text{m/s}^2$).
---options---
- Um corpo de $5\ \text{kg}$ a $1\ \text{m}$ de altura
- Um corpo de $2\ \text{kg}$ a $3\ \text{m}$ de altura
- Um corpo de $1\ \text{kg}$ a $10\ \text{m}$ de altura
- Um corpo de $0{,}5\ \text{kg}$ a $30\ \text{m}$ de altura
---hints---
- Calcule a energia potencial de cada corpo antes de ordenar.
- Use $E_{pg} = m\,g\,h$ para cada par de massa e altura.
- Depois de calcular os valores em joules, ordene do menor para o maior.
---resolution---
Calculando $E_{pg} = m g h$ para cada um:

- $5\ \text{kg}$ a $1\ \text{m}$: $5 \times 10 \times 1 = 50\ \text{J}$
- $2\ \text{kg}$ a $3\ \text{m}$: $2 \times 10 \times 3 = 60\ \text{J}$
- $1\ \text{kg}$ a $10\ \text{m}$: $1 \times 10 \times 10 = 100\ \text{J}$
- $0{,}5\ \text{kg}$ a $30\ \text{m}$: $0{,}5 \times 10 \times 30 = 150\ \text{J}$

Ordem crescente: $50 < 60 < 100 < 150$. Repare que o corpo mais pesado tem a **menor** energia potencial: o que importa é o produto $m \cdot h$.
:::
