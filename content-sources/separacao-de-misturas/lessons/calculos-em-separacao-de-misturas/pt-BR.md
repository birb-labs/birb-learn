---
title: Cálculos em separação de misturas
---

:::text
## Balanço de massa

Em uma separação física vale a **conservação da massa**: a soma das massas dos componentes recuperados (mais as perdas) é igual à massa inicial. Em um fluxograma de várias etapas, escreva a massa que entra e a que sai em cada uma.

$$m_{\text{entrada}} = m_{\text{saída}1} + m_{\text{saída}2} + \dots$$

## Porcentagem em massa

$$\%\,\text{componente} = \frac{m_{\text{componente}}}{m_{\text{mistura}}} \times 100$$

Para uma mistura de composição conhecida, a massa de cada componente é a porcentagem multiplicada pela massa total.

## Rendimento de uma separação

$$\eta = \frac{m_{\text{recuperada}}}{m_{\text{presente na mistura}}} \times 100$$

Se uma mistura de $200\ \text{g}$ tem $30\%$ de sal ($60\ \text{g}$) e recuperam-se $54\ \text{g}$, o rendimento é $54/60 = 90\%$.

Se há etapas em série, o rendimento global é o produto dos rendimentos de cada etapa: $\eta_{\text{global}} = \eta_1 \cdot \eta_2 \cdots$.

## Densidade e volume das fases

$$d = \frac{m}{V}$$

Em uma mistura de líquidos imiscíveis, a fase mais densa fica embaixo. Para decantação, a massa de cada fase é $m = d\cdot V$.

## Concentração da solução recuperada

- **Concentração comum:** $C = \dfrac{m_{\text{soluto}}}{V_{\text{solução}}}$ (g/L).
- **Porcentagem em massa:** $\%\ = \dfrac{m_{\text{soluto}}}{m_{\text{solução}}}\times 100$.
- **Mol/L:** $\mathcal{M} = \dfrac{n}{V} = \dfrac{m}{M\cdot V}$.

Na evaporação parcial do solvente, a massa de soluto é a mesma e a concentração aumenta. Na diluição, ocorre o contrário: $C_1 V_1 = C_2 V_2$.

## Vazões em fluxogramas

Em regime estacionário, a vazão mássica que entra em um processo é igual à que sai ($\dot m = \Delta m/\Delta t$). Se um decantador recebe $120\ \text{kg/h}$ de lodo e retira $30\ \text{kg/h}$ de sólido, saem $90\ \text{kg/h}$ de líquido clarificado.

## Roteiro de resolução

1. Identifique os componentes e a massa (ou volume) inicial de cada um.
2. Descubra qual propriedade separa cada etapa.
3. Faça o balanço de massa etapa por etapa.
4. Aplique a definição pedida (porcentagem, rendimento, concentração, vazão).
5. Confira se as massas somam o total.
:::

:::solved_exercise Exercício resolvido 1: balanço em três etapas
Uma amostra de $250\ \text{g}$ contém $40\%$ de areia, $20\%$ de limalha de ferro e o restante de sal. A limalha é removida com ímã; a areia por filtração em água; o sal por evaporação. Qual a massa recuperada de cada componente (rendimento de $100\%$)?
---resolution---
Areia: $0{,}40 \times 250 = 100\ \text{g}$.

Ferro: $0{,}20 \times 250 = 50\ \text{g}$.

Sal: $250 - 100 - 50 = 100\ \text{g}$ (que correspondem a $40\%$).

**Resposta:** areia $100\ \text{g}$, ferro $50\ \text{g}$ e sal $100\ \text{g}$.
:::

:::solved_exercise Exercício resolvido 2: rendimento global
Uma separação tem duas etapas em série, com rendimentos de $90\%$ e $80\%$. Que massa de produto se obtém de $500\ \text{g}$ do componente?
---resolution---
$$\eta_{\text{global}} = 0{,}90 \times 0{,}80 = 0{,}72$$

$$m = 0{,}72 \times 500 = 360\ \text{g}$$

**Resposta:** $360\ \text{g}$.
:::

:::solved_exercise Exercício resolvido 3: concentração do sal recuperado
Dissolvem-se $58{,}5\ \text{g}$ de NaCl ($M = 58{,}5\ \text{g/mol}$) em água formando $500\ \text{mL}$ de solução, depois evaporam-se $250\ \text{mL}$ de água. Qual a concentração final em mol/L?
---resolution---
$n = \dfrac{58{,}5}{58{,}5} = 1\ \text{mol}$. O volume final é $500 - 250 = 250\ \text{mL} = 0{,}25\ \text{L}$.

$$\mathcal{M} = \frac{1}{0{,}25} = 4\ \text{mol/L}$$

**Resposta:** $4\ \text{mol/L}$.
:::
