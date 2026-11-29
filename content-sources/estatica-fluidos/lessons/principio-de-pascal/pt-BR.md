---
title: Princípio de Pascal
---

:::text
## A pressão se transmite por inteiro

Em um líquido em equilíbrio, a pressão em cada ponto é $p = p_0 + \mu\,g\,h$. E se aumentarmos a pressão $p_0$ sobre a superfície, empurrando-a com um êmbolo, por exemplo? O físico e matemático francês **Blaise Pascal** (1623 a 1662) estabeleceu o resultado:

> O acréscimo de pressão exercido em um ponto de um líquido em equilíbrio **se transmite integralmente** a todos os pontos do líquido e às paredes do recipiente.

Isso vale para fluidos **incompressíveis** em equilíbrio. Se aplicamos uma pressão extra $\Delta p$ em um ponto, a pressão em **todos** os outros pontos aumenta exatamente $\Delta p$. É a base de todas as máquinas hidráulicas.
:::

:::text
## A prensa hidráulica

Considere dois cilindros ligados por um tubo, preenchidos com líquido, cada um fechado por um êmbolo (pistão): um de área pequena $A_1$ e outro de área grande $A_2$. Uma força $F_1$ sobre o êmbolo menor cria uma pressão no líquido:

$$p = \frac{F_1}{A_1}$$

Pelo princípio de Pascal, essa mesma pressão atua sobre o êmbolo maior, que recebe uma força $F_2$ tal que $p = F_2/A_2$. Igualando as duas pressões:

$$\boxed{\frac{F_1}{A_1} = \frac{F_2}{A_2}} \quad\Rightarrow\quad F_2 = F_1\cdot\frac{A_2}{A_1}$$

A força é **multiplicada** pela razão entre as áreas: com um êmbolo grande $50$ vezes maior, a força é $50$ vezes maior.

**Não é de graça.** O líquido é incompressível: o volume que o êmbolo menor desloca é o mesmo que o maior recebe. Se $d_1$ e $d_2$ são os deslocamentos:

$$A_1\,d_1 = A_2\,d_2 \quad\Rightarrow\quad d_2 = d_1\cdot\frac{A_1}{A_2}$$

O êmbolo maior sobe **menos** na mesma proporção em que a força aumentou. Em uma prensa ideal, o **trabalho** realizado nos dois êmbolos é o mesmo: $F_1\,d_1 = F_2\,d_2$, assim como nas alavancas.
:::

:::solved_exercise Exercício resolvido 1: uma prensa com razão 50
Em uma prensa hidráulica, o êmbolo menor tem área $100\ \text{cm}^2$ e o maior tem $5000\ \text{cm}^2$. Que força deve ser aplicada ao êmbolo menor para equilibrar uma força de $2500\ \text{N}$ no maior? E que pressão se estabelece no líquido?
---resolution---
A razão entre as áreas é $A_2/A_1 = 5000/100 = 50$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = \frac{2500}{50} = 50\ \text{N}$$

Pressão no líquido (com a área do êmbolo menor em $\text{m}^2$, $100\ \text{cm}^2 = 0{,}01\ \text{m}^2$):

$$p = \frac{F_1}{A_1} = \frac{50}{0{,}01} = 5000\ \text{Pa}$$

**Resposta:** $50\ \text{N}$; a pressão adicional no líquido é $5000\ \text{Pa}$.
:::

:::solved_exercise Exercício resolvido 2: o elevador de carros
Um elevador hidráulico de oficina levanta um carro de $1200\ \text{kg}$ apoiado sobre um êmbolo de área $0{,}40\ \text{m}^2$. O êmbolo menor, onde se aplica a força, tem área de $0{,}020\ \text{m}^2$. Que força é necessária para sustentar o carro? Use $g = 10\ \text{m/s}^2$.
---resolution---
O peso do carro é $P = 1200\cdot 10 = 12\,000\ \text{N}$.

$$F_1 = F_2\cdot\frac{A_1}{A_2} = 12\,000\cdot\frac{0{,}020}{0{,}40} = 12\,000\cdot 0{,}05 = 600\ \text{N}$$

**Resposta:** $600\ \text{N}$: o equivalente ao peso de uma pessoa de $60\ \text{kg}$ sustenta um carro de $1200\ \text{kg}$.
:::

:::simulator hydraulic-press {"force":50,"smallArea":100,"largeArea":5000}
A prensa hidráulica
Altere a força no êmbolo menor e as áreas dos dois êmbolos. A pressão no fluido é a mesma, e a força no êmbolo maior é multiplicada pela razão das áreas. Veja também quanto o êmbolo maior se desloca para cada centímetro do menor: o ganho de força é pago com deslocamento.
:::

:::solved_exercise Exercício resolvido 3: quanto o êmbolo menor precisa descer
No elevador do exercício anterior, o carro precisa subir $0{,}10\ \text{m}$. Quanto o êmbolo menor precisa descer? Confira a conservação do trabalho.
---resolution---
O volume deslocado se conserva: $A_1\,d_1 = A_2\,d_2$.

$$d_1 = d_2\cdot\frac{A_2}{A_1} = 0{,}10\cdot\frac{0{,}40}{0{,}020} = 0{,}10\cdot 20 = 2{,}0\ \text{m}$$

Trabalho no êmbolo menor: $F_1\,d_1 = 600\cdot 2{,}0 = 1200\ \text{J}$.

Trabalho no êmbolo maior: $F_2\,d_2 = 12\,000\cdot 0{,}10 = 1200\ \text{J}$.

Os trabalhos são iguais, como deve ser em uma prensa ideal.

**Resposta:** $2{,}0\ \text{m}$.
:::

:::solved_exercise Exercício resolvido 4: o freio hidráulico
No sistema de freios de um carro, o pedal aplica uma força de $100\ \text{N}$ a um êmbolo de $2\ \text{cm}^2$. O êmbolo que atua sobre a pastilha do freio tem $8\ \text{cm}^2$. Que força atua na pastilha?
---resolution---
A razão das áreas é $8/2 = 4$. Pelo princípio de Pascal:

$$F_2 = F_1\cdot\frac{A_2}{A_1} = 100\cdot 4 = 400\ \text{N}$$

Os carros reais usam ainda um servofreio e uma alavanca no pedal, que multiplicam ainda mais a força.

**Resposta:** $400\ \text{N}$.
:::

:::real_world_application Freios, macacos e cadeiras de dentista
O princípio de Pascal está em todos os sistemas hidráulicos: freios de automóveis, macacos hidráulicos, elevadores de carros, escavadeiras, prensas industriais, cadeiras de dentista e até as portas de ônibus. Eles usam o líquido para **transmitir** e **multiplicar** a força, ligando a mão ou o pé de quem opera a um mecanismo que exige muito mais força. Usa-se óleo em vez de água porque ele não congela, não enferruja as peças e lubrifica o sistema.
:::

:::curiosity O barril de Pascal
Conta-se que Pascal demonstrou o poder da pressão hidrostática enchendo um barril com água e encaixando no topo um tubo muito fino e muito alto. Ao despejar apenas um pouco de água no tubo, a pressão no barril aumentou tanto que ele estourou. O volume extra era pequeno, mas, pela lei de Stevin, a altura da coluna de água é que determina a pressão, e uma coluna alta cria uma pressão enorme.
:::
