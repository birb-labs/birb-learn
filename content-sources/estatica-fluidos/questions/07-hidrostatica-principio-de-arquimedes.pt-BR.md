:::question hid-35 short_text easy hidro-arquimedes lessons=principio-de-arquimedes
Como se chama a força vertical, para cima, que um fluido exerce sobre um corpo nele mergulhado?
---hints---
- É a força que faz um objeto parecer mais leve dentro da água.
- O nome começa com a letra "e" e está ligado ao princípio de Arquimedes.
- O nome da força é a palavra que começa com "emp": ela "empurra" o corpo para cima.
---answers---
- empuxo
- Empuxo
---resolution---
O fluido exerce sobre o corpo mergulhado uma força vertical, para cima, chamada **empuxo**. Pelo princípio de Arquimedes, seu módulo é igual ao peso do fluido deslocado.

**Resposta:** empuxo.
:::

:::question hid-36 numeric easy hidro-arquimedes answer=30 lessons=principio-de-arquimedes
Uma esfera de volume $3\ \text{L}$ está totalmente mergulhada na água ($1000\ \text{kg/m}^3$). Qual é o empuxo sobre ela, em newtons? Use $g = 10\ \text{m/s}^2$.
---hints---
- O empuxo é o peso do volume de líquido que o corpo desloca.
- $E = \mu_L\,V_{desl}\,g$, com $V$ em metros cúbicos.
- $3\ \text{L} = 3\cdot 10^{-3}\ \text{m}^3$. Multiplique por $1000$ e por $10$.
---resolution---
$V = 3\ \text{L} = 3\cdot 10^{-3}\ \text{m}^3$.

$$E = \mu_L\,V\,g = 1000\cdot 3\cdot 10^{-3}\cdot 10 = 30\ \text{N}$$

**Resposta:** $30\ \text{N}$.
---check---
1000 * 3e-3 * 10
:::

:::question hid-37 numeric medium hidro-arquimedes answer=0.9 lessons=principio-de-arquimedes
Um bloco de gelo, de massa específica $900\ \text{kg/m}^3$, flutua na água ($1000\ \text{kg/m}^3$). Que fração do volume do bloco fica submersa?
---hints---
- Quando o corpo flutua em equilíbrio, o empuxo é igual ao peso.
- Isso leva a $\dfrac{V_{sub}}{V} = \dfrac{\mu_{corpo}}{\mu_{liquido}}$.
- Divida $900$ por $1000$. Dê a resposta como fração (número entre $0$ e $1$).
---resolution---
Em equilíbrio, $E = P$: $\mu_L\,V_{sub}\,g = \mu_c\,V\,g$. Logo:

$$\frac{V_{sub}}{V} = \frac{\mu_c}{\mu_L} = \frac{900}{1000} = 0{,}9$$

**Resposta:** $0{,}9$ (isto é, $90\,\%$).
---check---
900 / 1000
:::

:::question hid-38 numeric medium hidro-arquimedes answer=30 lessons=principio-de-arquimedes
Um bloco de $5\ \text{kg}$ e volume $2\ \text{L}$ é mantido totalmente submerso na água ($1000\ \text{kg/m}^3$). Qual é o seu peso aparente, em newtons? Use $g = 10\ \text{m/s}^2$.
---hints---
- O peso aparente é o peso real menos o empuxo.
- Calcule $P = m\,g$ e $E = \mu_L\,V\,g$, com o volume em $\text{m}^3$.
- $P = 50\ \text{N}$ e $E = 1000\cdot 2\cdot 10^{-3}\cdot 10 = 20\ \text{N}$. Subtraia.
---resolution---
Peso: $P = 5\cdot 10 = 50\ \text{N}$.

Empuxo: $E = \mu_L\,V\,g = 1000\cdot 2\cdot 10^{-3}\cdot 10 = 20\ \text{N}$.

$$P_{ap} = P - E = 50 - 20 = 30\ \text{N}$$

**Resposta:** $30\ \text{N}$.
---check---
5 * 10 - 1000 * 2e-3 * 10
:::

:::question hid-39 multiple_response hard hidro-arquimedes lessons=principio-de-arquimedes
Um navio de aço flutua na água do mar. Marque todas as afirmações **corretas**.
---options---
- [x] O empuxo sobre o navio é igual ao seu peso.
- [x] A massa específica média do navio, contando o ar de seu interior, é menor que a da água.
- [ ] O aço tem massa específica menor que a da água do mar.
- [ ] O empuxo sobre o navio é maior que o seu peso.
---hints---
- Se o navio está em repouso na superfície, a resultante sobre ele é nula.
- O aço é muito mais denso que a água, mas o casco do navio é oco.
- No equilíbrio, $E = P$. O que importa para flutuar é a densidade **média** do conjunto, e não a do material do casco.
---resolution---
O navio está em equilíbrio, então $E = P$ (a quarta afirmação é falsa). O aço é muito mais denso que a água (a terceira é falsa), mas o casco é oco e cheio de ar: a **densidade média** do conjunto é menor que a da água, e por isso ele flutua.

**Resposta:** as duas primeiras afirmações.
:::

:::question hid-40 numeric hard hidro-arquimedes answer=0.2 lessons=principio-de-arquimedes
Um bloco de madeira, de volume $0{,}40\ \text{m}^3$ e massa específica $500\ \text{kg/m}^3$, flutua na água ($1000\ \text{kg/m}^3$). Qual é o volume submerso, em metros cúbicos?
---hints---
- Em equilíbrio, o empuxo é igual ao peso do bloco.
- A fração submersa é $\mu_c/\mu_L$; o volume submerso é essa fração do volume total.
- $500/1000 = 0{,}5$. Multiplique por $0{,}40$.
---resolution---
A fração submersa é:

$$\frac{V_{sub}}{V} = \frac{\mu_c}{\mu_L} = \frac{500}{1000} = 0{,}5$$

$$V_{sub} = 0{,}5\cdot 0{,}40 = 0{,}20\ \text{m}^3$$

**Resposta:** $0{,}20\ \text{m}^3$.
---check---
(500 / 1000) * 0.40
:::
