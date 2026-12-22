:::question nca-01 multiple_choice easy newton-com-atrito lessons=atrito-estatico-e-cinetico,atrito
O módulo máximo da força de atrito estático entre um bloco e uma superfície é dado por:
---options---
- [ ] $f_{e,\max} = \mu_e\,m$
- [x] $f_{e,\max} = \mu_e\,N$
- [ ] $f_{e,\max} = \mu_e\,N\,v$
- [ ] $f_{e,\max} = N/\mu_e$
---hints---
- O atrito depende da natureza das superfícies e de quanto elas se comprimem uma contra a outra.
- A grandeza que mede a compressão entre as superfícies é a força normal.
- O coeficiente de atrito multiplica a força normal.
---resolution---
O atrito estático máximo é proporcional à força normal $N$, com o coeficiente de atrito estático $\mu_e$ como constante de proporcionalidade: $f_{e,\max} = \mu_e\,N$. Ele não depende diretamente da massa (só por meio de $N$), da velocidade nem da área de contato.

**Resposta:** $f_{e,\max} = \mu_e\,N$.
:::

:::question nca-02 true_false easy newton-com-atrito answer=false lessons=atrito-estatico-e-cinetico
Verdadeiro ou falso: enquanto o bloco permanece parado, a força de atrito estático é sempre igual a $\mu_e\,N$.
---hints---
- Pense no que acontece quando você empurra levemente uma caixa pesada e ela não se move.
- O atrito estático se ajusta à força aplicada, até um valor máximo.
- $\mu_e N$ é apenas o limite superior. Se o bloco está parado, o atrito é o que equilibra as demais forças.
---resolution---
O atrito estático **se ajusta**: vale o necessário para manter o bloco parado, entre $0$ e $\mu_e N$. Só na iminência de deslizamento ele atinge o valor $\mu_e N$.

**Resposta:** falso.
:::

:::question nca-03 numeric easy newton-com-atrito answer=15 lessons=atrito-estatico-e-cinetico,atrito
Um bloco de $5\ \text{kg}$ desliza sobre um piso horizontal com coeficiente de atrito cinético $\mu_c = 0{,}3$. Qual é o módulo da força de atrito, em newtons? ($g = 10\ \text{m/s}^2$)
---hints---
- O bloco desliza, então o atrito é o cinético: $f_c = \mu_c\,N$.
- No piso horizontal, sem outras forças verticais, $N = P = m\,g$.
- $N = 50\ \text{N}$. Multiplique por $0{,}3$.
---resolution---
No piso horizontal, $N = m\,g = 5\cdot 10 = 50\ \text{N}$.

$$f_c = \mu_c\,N = 0{,}3\cdot 50 = 15\ \text{N}$$

**Resposta:** $15\ \text{N}$.
---check---
0.3 * 5 * 10
:::

:::question nca-04 numeric easy newton-com-atrito answer=80 lessons=atrito-estatico-e-cinetico,atrito
Uma caixa de $20\ \text{kg}$ está em repouso sobre um piso horizontal, com $\mu_e = 0{,}4$. Qual é o menor módulo, em newtons, da força horizontal capaz de colocá-la em movimento? ($g = 10\ \text{m/s}^2$)
---hints---
- A caixa começa a se mover quando a força aplicada supera o atrito estático máximo.
- $f_{e,\max} = \mu_e\,N$, com $N = m\,g$.
- $N = 200\ \text{N}$; multiplique por $0{,}4$.
---resolution---
$N = m\,g = 20\cdot 10 = 200\ \text{N}$.

$$F_{\min} = f_{e,\max} = \mu_e\,N = 0{,}4\cdot 200 = 80\ \text{N}$$

(Qualquer força maior que $80\ \text{N}$ coloca a caixa em movimento. Com exatamente $80\ \text{N}$ ela está na iminência de se mover.)

**Resposta:** $80\ \text{N}$.
---check---
0.4 * 20 * 10
:::

:::question nca-05 numeric easy newton-com-atrito answer=30 lessons=atrito-estatico-e-cinetico
Um bloco de $10\ \text{kg}$ está em repouso sobre uma mesa horizontal, com $\mu_e = 0{,}5$. Uma força horizontal de $30\ \text{N}$ é aplicada sobre ele e o bloco continua parado. Qual é o módulo da força de atrito, em newtons? ($g = 10\ \text{m/s}^2$)
---hints---
- Compare $30\ \text{N}$ com o atrito estático máximo para verificar que o bloco realmente não se move.
- Se o bloco está parado, a resultante horizontal é nula.
- O atrito equilibra a força aplicada: $f_e = F$.
---resolution---
O atrito estático máximo é $\mu_e N = 0{,}5\cdot 100 = 50\ \text{N}$, maior que $30\ \text{N}$, então o bloco não desliza.

Com o bloco em repouso, $F_R = 0$ na horizontal:

$$f_e = F = 30\ \text{N}$$

**Resposta:** $30\ \text{N}$, e não $50\ \text{N}$.
---check---
30
:::

:::question nca-06 multiple_choice easy newton-com-atrito lessons=atrito-estatico-e-cinetico
Em um gráfico do módulo da força de atrito em função da força $F$ aplicada a um bloco, o que ocorre no instante em que o bloco começa a deslizar?
---options---
- [ ] O atrito aumenta de forma contínua, sem nenhuma queda.
- [x] O atrito atinge o valor máximo $\mu_e N$ e depois passa ao valor constante $\mu_c N$, menor ou igual a ele.
- [ ] O atrito se anula, pois o bloco deixa de estar em contato com a superfície.
- [ ] O atrito passa a crescer proporcionalmente à velocidade.
---hints---
- O gráfico tem um trecho crescente (corpo parado) e um trecho constante (corpo deslizando).
- O ponto mais alto é o atrito estático máximo.
- Depois do pico, o atrito cinético assume um valor constante, que não é maior que o pico.
---resolution---
Enquanto o bloco está parado, $f_e = F$ (reta crescente). Em $F = \mu_e N$ o atrito estático é máximo. Ao iniciar o deslizamento, passa a valer o atrito cinético, $f_c = \mu_c N$, constante e menor ou igual a $\mu_e N$, de modo que o gráfico "cai" para um patamar horizontal.

**Resposta:** o atrito atinge $\mu_e N$ e depois passa ao valor constante $\mu_c N$.
:::

:::question nca-07 numeric medium newton-com-atrito answer=2 lessons=atrito-estatico-e-cinetico,atrito
Um bloco de $10\ \text{kg}$ repousa sobre um piso horizontal com $\mu_e = 0{,}5$ e $\mu_c = 0{,}4$. Uma força horizontal de $60\ \text{N}$ é aplicada. Qual é a aceleração do bloco, em $\text{m/s}^2$? ($g = 10\ \text{m/s}^2$)
---hints---
- Primeiro verifique se $60\ \text{N}$ supera o atrito estático máximo.
- $\mu_e N = 50\ \text{N}$. O bloco desliza e o atrito passa a ser o cinético.
- $a = (F - \mu_c N)/m = (60 - 40)/10$.
---resolution---
$N = 100\ \text{N}$ e $f_{e,\max} = 0{,}5\cdot 100 = 50\ \text{N} < 60\ \text{N}$: o bloco desliza.

$$a = \frac{F - \mu_c N}{m} = \frac{60 - 0{,}4\cdot 100}{10} = \frac{20}{10} = 2\ \text{m/s}^2$$

**Resposta:** $2\ \text{m/s}^2$.
---check---
(60 - 0.4 * 100) / 10
:::

:::question nca-08 numeric medium newton-com-atrito answer=1.25 lessons=atrito-estatico-e-cinetico
Um bloco de $8\ \text{kg}$ já está em movimento sobre um piso horizontal com $\mu_c = 0{,}25$ e é puxado por uma força horizontal de $30\ \text{N}$. Qual é a sua aceleração, em $\text{m/s}^2$? ($g = 10\ \text{m/s}^2$)
---hints---
- O bloco já desliza, então o atrito é cinético.
- Calcule $N = m\,g$ e depois $f_c = \mu_c N$.
- $f_c = 20\ \text{N}$. Aplique $F - f_c = m\,a$.
---resolution---
$N = 8\cdot 10 = 80\ \text{N}$ e $f_c = 0{,}25\cdot 80 = 20\ \text{N}$.

$$a = \frac{F - f_c}{m} = \frac{30 - 20}{8} = 1{,}25\ \text{m/s}^2$$

**Resposta:** $1{,}25\ \text{m/s}^2$.
---check---
(30 - 0.25 * 80) / 8
:::

:::question nca-09 true_false easy newton-com-atrito answer=true lessons=atrito-estatico-e-cinetico
Verdadeiro ou falso: para um mesmo par de superfícies, o coeficiente de atrito cinético costuma ser menor ou igual ao coeficiente de atrito estático.
---hints---
- Pense em por que é mais difícil começar a empurrar um armário do que mantê-lo em movimento.
- A força para iniciar o movimento é relacionada a $\mu_e$, e a força para mantê-lo, a $\mu_c$.
- É preciso mais força para iniciar do que para manter o movimento.
---resolution---
Em geral, $\mu_c \le \mu_e$. É por isso que o esforço para colocar um objeto pesado em movimento é maior que o esforço para mantê-lo deslizando.

**Resposta:** verdadeiro.
:::

:::question nca-10 multiple_choice easy newton-com-atrito lessons=atrito-estatico-e-cinetico,atrito
Uma pessoa caminha para a frente sobre um piso horizontal. Qual é o sentido da força de atrito que o piso exerce sobre os pés dela?
---options---
- [ ] Para trás, sempre se opondo ao movimento.
- [x] Para a frente, no sentido do movimento.
- [ ] Vertical, para cima.
- [ ] Não há força de atrito horizontal sobre a pessoa.
---hints---
- Ao andar, o pé empurra o chão para trás.
- Pela terceira lei, o chão responde com uma força de mesmo módulo e sentido oposto.
- O atrito aqui é estático e é a força que faz a pessoa avançar.
---resolution---
O pé empurra o chão para trás. Pela terceira lei de Newton, o chão empurra o pé para a frente, por meio do atrito estático. É essa força que acelera a pessoa. Em gelo muito liso, o atrito é pequeno e não conseguimos andar.

**Resposta:** para a frente, no sentido do movimento.
:::

:::question nca-11 true_false easy newton-com-atrito answer=true lessons=atrito-estatico-e-cinetico
Verdadeiro ou falso: um bloco em repouso sobre um piso horizontal rugoso, sem nenhuma força horizontal aplicada, não sofre atrito.
---hints---
- Imagine o bloco só com o peso e a normal agindo sobre ele.
- Se não há tendência de deslizamento, o atrito não é necessário.
- O atrito estático vale o necessário para manter o equilíbrio, e aqui esse valor é zero.
---resolution---
O atrito estático só surge para impedir um deslizamento. Se nenhuma força horizontal tenta mover o bloco, o equilíbrio horizontal já é garantido sem ele, e $f_e = 0$.

**Resposta:** verdadeiro.
:::

:::question nca-12 numeric medium newton-com-atrito answer=4.32 lessons=atrito-estatico-e-cinetico
Um bloco de $5\ \text{kg}$ é puxado sobre um piso horizontal por uma corda que exerce uma força de $40\ \text{N}$ inclinada $37^\circ$ acima da horizontal. O coeficiente de atrito cinético é $0{,}4$. Qual é a aceleração, em $\text{m/s}^2$? ($\sin 37^\circ = 0{,}6$, $\cos 37^\circ = 0{,}8$, $g = 10\ \text{m/s}^2$)
---hints---
- A componente vertical da força da corda alivia o piso: a normal diminui.
- $N = m\,g - F\sin\theta$.
- Depois calcule $f_c = \mu_c N$ e use $F\cos\theta - f_c = m\,a$.
---resolution---
Vertical: $N = m\,g - F\sin\theta = 50 - 40\cdot 0{,}6 = 26\ \text{N}$.

Atrito: $f_c = 0{,}4\cdot 26 = 10{,}4\ \text{N}$.

Horizontal: $F\cos\theta - f_c = m\,a$

$$a = \frac{40\cdot 0{,}8 - 10{,}4}{5} = \frac{21{,}6}{5} = 4{,}32\ \text{m/s}^2$$

**Resposta:** $4{,}32\ \text{m/s}^2$.
---check---
(40 * 0.8 - 0.4 * (50 - 40 * 0.6)) / 5
:::

:::question nca-13 numeric medium newton-com-atrito answer=75 lessons=atrito-estatico-e-cinetico
Um bloco de $10\ \text{kg}$ é puxado sobre o piso por uma força de $50\ \text{N}$ inclinada $30^\circ$ acima da horizontal. Qual é o módulo da força normal sobre o bloco, em newtons? ($\sin 30^\circ = 0{,}5$, $g = 10\ \text{m/s}^2$)
---hints---
- O bloco não acelera na vertical, então a resultante vertical é nula.
- Para cima: $N$ e a componente vertical de $F$. Para baixo: o peso.
- $N + F\sin 30^\circ = m\,g$.
---resolution---
Equilíbrio vertical: $N + F\sin\theta = m\,g$.

$$N = 100 - 50\cdot 0{,}5 = 100 - 25 = 75\ \text{N}$$

**Resposta:** $75\ \text{N}$.
---check---
100 - 50 * 0.5
:::

:::question nca-14 numeric medium newton-com-atrito answer=160 lessons=atrito-estatico-e-cinetico
Uma pessoa empurra uma caixa de $10\ \text{kg}$ com uma força de $100\ \text{N}$ dirigida $37^\circ$ **abaixo** da horizontal. Qual é a força normal do piso sobre a caixa, em newtons? ($\sin 37^\circ = 0{,}6$, $g = 10\ \text{m/s}^2$)
---hints---
- Empurrar para baixo faz o piso sustentar também parte da força aplicada.
- $N = m\,g + F\sin\theta$.
- $m\,g = 100\ \text{N}$ e $F\sin\theta = 60\ \text{N}$.
---resolution---
Equilíbrio vertical: $N = P + F\sin\theta = 100 + 100\cdot 0{,}6 = 160\ \text{N}$.

**Resposta:** $160\ \text{N}$.
---check---
100 + 100 * 0.6
:::

:::question nca-15 numeric medium newton-com-atrito answer=0.4 lessons=atrito-estatico-e-cinetico,atrito
Um bloco de $10\ \text{kg}$ é puxado por uma força horizontal de $40\ \text{N}$ e se move com velocidade constante sobre um piso horizontal. Qual é o coeficiente de atrito cinético entre o bloco e o piso? ($g = 10\ \text{m/s}^2$)
---hints---
- Velocidade constante significa aceleração nula e resultante nula.
- Na horizontal, a força aplicada é igual ao atrito cinético.
- $f_c = 40\ \text{N} = \mu_c\,N$, com $N = 100\ \text{N}$.
---resolution---
Com $a = 0$: $F = f_c = \mu_c\,N$.

$$\mu_c = \frac{F}{N} = \frac{40}{100} = 0{,}4$$

**Resposta:** $0{,}4$.
---check---
40 / 100
:::

:::question nca-16 numeric medium newton-com-atrito answer=1.5 lessons=atrito-estatico-e-cinetico
Um bloco de $10\ \text{kg}$ repousa sobre um piso com $\mu_e = 0{,}6$ e $\mu_c = 0{,}5$. Aplica-se uma força horizontal de $65\ \text{N}$. Qual é a aceleração do bloco, em $\text{m/s}^2$? ($g = 10\ \text{m/s}^2$)
---hints---
- Veja se $65\ \text{N}$ vence o atrito estático máximo.
- $\mu_e N = 60\ \text{N} < 65\ \text{N}$, então o bloco desliza.
- Depois de começar a deslizar, o atrito cai para $\mu_c N = 50\ \text{N}$.
---resolution---
$f_{e,\max} = 0{,}6\cdot 100 = 60\ \text{N} < 65\ \text{N}$: o bloco desliza, com atrito cinético $f_c = 0{,}5\cdot 100 = 50\ \text{N}$.

$$a = \frac{65 - 50}{10} = 1{,}5\ \text{m/s}^2$$

**Resposta:** $1{,}5\ \text{m/s}^2$.
---check---
(65 - 0.5 * 100) / 10
:::

:::question nca-17 multiple_choice medium newton-com-atrito lessons=atrito-estatico-e-cinetico,atrito
Um bloco desliza sobre um piso horizontal. Se a massa do bloco for dobrada, mantendo-se as mesmas superfícies, o que ocorre com o módulo da força de atrito cinético e com a desaceleração do bloco quando só o atrito age sobre ele?
---options---
- [ ] A força de atrito não muda e a desaceleração dobra.
- [x] A força de atrito dobra e a desaceleração não muda.
- [ ] A força de atrito dobra e a desaceleração cai pela metade.
- [ ] Nenhuma das duas muda.
---hints---
- O atrito é proporcional à normal, que depende da massa.
- Escreva a desaceleração como $a = f_c/m = \mu_c\,m\,g/m$.
- A massa se cancela na desaceleração.
---resolution---
$f_c = \mu_c\,m\,g$ dobra quando $m$ dobra. Já a desaceleração, $a = f_c/m = \mu_c\,g$, não depende da massa e portanto não muda.

**Resposta:** a força de atrito dobra e a desaceleração não muda.
:::

:::question nca-18 multiple_response medium newton-com-atrito lessons=atrito-estatico-e-cinetico,atrito
Sobre o atrito entre sólidos, na descrição usada no ensino médio, marque **todas** as afirmações corretas.
---options---
- [x] O atrito cinético é proporcional à força normal.
- [x] O atrito estático se ajusta à força aplicada, até um valor máximo.
- [ ] O atrito cinético aumenta quando a área de contato aumenta.
- [ ] O atrito estático máximo é sempre menor que o atrito cinético.
---hints---
- Lembre das fórmulas $f_c = \mu_c N$ e $0 \le f_e \le \mu_e N$.
- Nenhuma dessas fórmulas contém a área de contato.
- Comparando os coeficientes, $\mu_c \le \mu_e$ para um mesmo par de superfícies.
---resolution---
- Correta: $f_c = \mu_c\,N$.
- Correta: $0 \le f_e \le \mu_e N$, o atrito estático se ajusta.
- Falsa: no modelo usado, o atrito não depende da área de contato.
- Falsa: em geral $\mu_c \le \mu_e$, então o atrito estático máximo é maior ou igual ao cinético.

**Resposta:** as duas primeiras afirmações.
:::

:::question nca-19 ordering medium newton-com-atrito lessons=atrito-estatico-e-cinetico
Uma força horizontal, aumentada lentamente a partir de zero, é aplicada a um armário em repouso. Ordene os eventos na sequência em que ocorrem.
---options---
- O atrito estático cresce junto com a força aplicada e o armário permanece parado.
- A força aplicada atinge $\mu_e\,N$, a iminência de deslizamento.
- O armário começa a deslizar.
- O atrito passa ao valor cinético, $\mu_c\,N$, menor ou igual ao máximo estático.
---hints---
- Comece pelo regime em que o armário ainda está parado.
- Em seguida vem o limite do atrito estático, e só depois o movimento.
- O atrito cinético só vale depois que o deslizamento começa.
---resolution---
1. Com $F < \mu_e N$, o atrito estático é igual a $F$ e o armário fica parado.
2. Quando $F$ chega a $\mu_e N$, o atrito estático está no máximo: iminência de deslizamento.
3. Qualquer aumento adicional faz o armário começar a deslizar.
4. Com o deslizamento, o atrito passa a ser o cinético, $\mu_c N$.
:::

:::question nca-20 matching medium newton-com-atrito lessons=atrito-estatico-e-cinetico
Associe cada situação ao valor da força de atrito que age no bloco.
---pairs---
- Bloco parado, com força aplicada menor que o limite ||| $f_e = F$, igual à força aplicada
- Bloco na iminência de deslizar ||| $f_e = \mu_e\,N$
- Bloco deslizando sobre a superfície ||| $f_c = \mu_c\,N$
---hints---
- Se o bloco está parado, a resultante é nula.
- Na iminência de deslizar, o atrito estático está no seu valor máximo.
- Depois que o bloco desliza, o atrito é o cinético, constante.
---resolution---
- Parado e abaixo do limite: equilíbrio, logo $f_e = F$.
- Iminência de deslizamento: o atrito estático atinge seu máximo, $\mu_e\,N$.
- Deslizando: atrito cinético, $f_c = \mu_c\,N$.
:::

:::question nca-21 numeric hard newton-com-atrito answer=50 lessons=atrito-estatico-e-cinetico
Um bloco de $10\ \text{kg}$ repousa sobre um piso com $\mu_e = 0{,}5$. Uma corda o puxa para cima com uma força $F$ que faz $53^\circ$ com a horizontal. Qual é o menor valor de $F$, em newtons, que coloca o bloco em movimento? ($\sin 53^\circ = 0{,}8$, $\cos 53^\circ = 0{,}6$, $g = 10\ \text{m/s}^2$)
---hints---
- Na iminência de movimento, a componente horizontal de $F$ é igual ao atrito estático máximo.
- A normal depende de $F$: $N = m\,g - F\sin\theta$.
- Resolva $F\cos\theta = \mu_e\,(m\,g - F\sin\theta)$ para $F$.
---resolution---
Na iminência: $F\cos\theta = \mu_e\,N$ com $N = m\,g - F\sin\theta$.

$$0{,}6\,F = 0{,}5\,(100 - 0{,}8\,F) = 50 - 0{,}4\,F$$

$$F\,(0{,}6 + 0{,}4) = 50 \;\Rightarrow\; F = 50\ \text{N}$$

Conferência: $N = 100 - 40 = 60\ \text{N}$, $\mu_e N = 30\ \text{N}$ e $F\cos\theta = 30\ \text{N}$. ✓

**Resposta:** $50\ \text{N}$.
---check---
0.5 * 100 / (0.6 + 0.5 * 0.8)
:::

:::question nca-22 numeric hard newton-com-atrito answer=250 lessons=atrito-estatico-e-cinetico
Um bloco de $10\ \text{kg}$ está em repouso sobre um piso com $\mu_e = 0{,}5$. Uma pessoa o empurra com uma força $F$ dirigida $53^\circ$ **abaixo** da horizontal. Qual é o menor valor de $F$, em newtons, que o coloca em movimento? ($\sin 53^\circ = 0{,}8$, $\cos 53^\circ = 0{,}6$, $g = 10\ \text{m/s}^2$)
---hints---
- Empurrando para baixo, a normal aumenta.
- $N = m\,g + F\sin\theta$ e, na iminência, $F\cos\theta = \mu_e N$.
- Substitua os valores: $0{,}6\,F = 0{,}5\,(100 + 0{,}8\,F)$.
---resolution---
Na iminência: $F\cos\theta = \mu_e\,(m\,g + F\sin\theta)$.

$$0{,}6\,F = 0{,}5\,(100 + 0{,}8\,F) = 50 + 0{,}4\,F$$

$$0{,}2\,F = 50 \;\Rightarrow\; F = 250\ \text{N}$$

Empurrar para baixo exige muito mais força que puxar para cima, porque a normal e o atrito crescem.

**Resposta:** $250\ \text{N}$.
---check---
0.5 * 100 / (0.6 - 0.5 * 0.8)
:::

:::question nca-23 numeric hard newton-com-atrito answer=0.75 lessons=atrito-estatico-e-cinetico
Um bloco de $10\ \text{kg}$ é puxado, com velocidade constante, sobre um piso horizontal por uma força de $60\ \text{N}$ inclinada $37^\circ$ acima da horizontal. Qual é o coeficiente de atrito cinético? ($\sin 37^\circ = 0{,}6$, $\cos 37^\circ = 0{,}8$, $g = 10\ \text{m/s}^2$)
---hints---
- Velocidade constante: resultantes horizontal e vertical nulas.
- Vertical: $N = m\,g - F\sin\theta$. Horizontal: $F\cos\theta = \mu_c\,N$.
- $N = 100 - 36 = 64\ \text{N}$ e $F\cos\theta = 48\ \text{N}$.
---resolution---
Vertical: $N = 100 - 60\cdot 0{,}6 = 64\ \text{N}$.

Horizontal, com $a = 0$: $F\cos\theta = \mu_c\,N$

$$\mu_c = \frac{60\cdot 0{,}8}{64} = \frac{48}{64} = 0{,}75$$

**Resposta:** $0{,}75$.
---check---
60 * 0.8 / (100 - 60 * 0.6)
:::

:::question nca-24 true_false medium newton-com-atrito answer=true lessons=atrito-estatico-e-cinetico
Verdadeiro ou falso: se uma corda puxa um bloco sobre um piso horizontal com uma inclinação para cima, a força normal que o piso exerce sobre o bloco é menor que o peso do bloco.
---hints---
- Decomponha a força da corda em componente horizontal e vertical.
- A componente vertical da corda aponta para cima, no mesmo sentido da normal.
- Na vertical, $N + F\sin\theta = P$.
---resolution---
Como a componente vertical $F\sin\theta$ aponta para cima, ela ajuda a sustentar o bloco. Pelo equilíbrio vertical, $N = P - F\sin\theta < P$.

**Resposta:** verdadeiro.
:::

:::question nca-25 short_text medium newton-com-atrito lessons=atrito-estatico-e-cinetico
Como se chama a situação em que a força de atrito estático atinge o seu valor máximo, $\mu_e N$, logo antes de o bloco começar a deslizar?
---hints---
- É um estado limite entre o repouso e o movimento.
- A palavra-chave descreve algo que está prestes a acontecer.
- Complete: "... de deslizamento".
---answers---
- iminência de deslizamento
- iminência de movimento
- Iminência de deslizamento
- Iminência de movimento
- iminencia de deslizamento
---resolution---
É a **iminência de deslizamento** (ou de movimento): o bloco ainda está parado, mas qualquer aumento na força aplicada o faz deslizar. Só nessa situação vale $f_e = \mu_e N$.

**Resposta:** iminência de deslizamento.
:::
