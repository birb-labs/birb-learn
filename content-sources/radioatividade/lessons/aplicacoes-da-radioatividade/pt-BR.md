---
title: Aplicações da Radioatividade
---

:::text
## Uma ferramenta e um risco

A radioatividade é, ao mesmo tempo, uma poderosa ferramenta e um perigo, e a diferença está em como e em que dose ela é usada. A radiação **ionizante** (alfa, beta, gama e raios X) tem energia suficiente para arrancar elétrons dos átomos que atravessa, o que pode danificar moléculas das células, inclusive o DNA. Em doses altas, causa queimaduras, doença da radiação e câncer. Em doses controladas, é usada para **ver o interior** de objetos e do corpo, **tratar doenças**, **datar** materiais antigos e **gerar energia**.

Há três regras clássicas de proteção radiológica: reduzir o **tempo** de exposição, aumentar a **distância** da fonte e usar **blindagem** adequada.
:::

:::text
## Principais aplicações

**Medicina**

- **Radioterapia:** feixes de radiação gama (do cobalto-60, por exemplo) ou de aceleradores são direcionados para destruir células de tumores.
- **Medicina nuclear:** pequenas doses de **traçadores radioativos** ajudam a visualizar órgãos. O **tecnécio-99m** ($T \approx 6\ \text{h}$) é o mais usado em diagnósticos. O **iodo-131** ($T \approx 8\ \text{dias}$) se acumula na tireoide e é usado no diagnóstico e no tratamento de doenças dessa glândula.
- **PET (tomografia por emissão de pósitrons):** usa o flúor-18 ligado a uma molécula de glicose para mapear o consumo de energia dos tecidos, como tumores.
- **Esterilização:** radiação gama esteriliza seringas, bandagens e instrumentos cirúrgicos sem o calor que os danificaria.

**Datação**

- **Carbono-14** ($T = 5730\ \text{anos}$): os seres vivos absorvem carbono, inclusive uma proporção constante de $^{14}\text{C}$. Ao morrer, deixam de absorver, e o $^{14}\text{C}$ decai. Medindo a fração restante, determina-se a idade de fósseis, madeira e tecidos de até cerca de $50\,000$ anos.
- Para idades geológicas, usam-se isótopos de meia-vida muito maior, como o urânio-238, o que permite datar rochas e estimar a idade da Terra (cerca de $4{,}5$ bilhões de anos).

**Indústria e agricultura**

- **Radiografia industrial** de soldas, tubulações e peças de aviões, para encontrar falhas sem destruir o material.
- **Medidores** de espessura de chapas, de nível de líquidos e de umidade do solo.
- **Conservação de alimentos:** a irradiação elimina bactérias e retarda o amadurecimento de frutas.
- **Controle de pragas:** machos de insetos esterilizados por radiação são soltos para reduzir a população.

**Energia**

- **Usinas nucleares** (fissão do urânio-235) e **geradores termoelétricos** de sondas espaciais, que usam o calor do decaimento do plutônio-238.
:::

:::solved_exercise Exercício resolvido 1: datação por carbono-14
Em um fóssil, a quantidade de $^{14}\text{C}$ é $25\,\%$ da existente em um ser vivo. Sendo a meia-vida do $^{14}\text{C}$ igual a $5730\ \text{anos}$, qual é a idade aproximada do fóssil?
---resolution---
$25\,\% = \dfrac{1}{4} = \dfrac{1}{2^2}$, logo passaram-se $n = 2$ meias-vidas.

$$t = n\cdot T = 2\cdot 5730 = 11\,460\ \text{anos}$$

**Resposta:** cerca de $11\,460$ anos.
:::

:::solved_exercise Exercício resolvido 2: iodo-131 no organismo
Um paciente recebe uma dose de iodo-131, de meia-vida $8\ \text{dias}$. Que fração do iodo-131 ainda não terá decaído depois de $24$ dias? (Ignore a eliminação biológica pelo corpo.)
---resolution---
$$n = \frac{24}{8} = 3 \qquad\Rightarrow\qquad \text{fração} = \frac{1}{2^3} = \frac{1}{8} = 12{,}5\,\%$$

**Resposta:** $12{,}5\,\%$.
:::

:::solved_exercise Exercício resolvido 3: tecnécio-99m em um exame
Em um exame, usa-se tecnécio-99m, de meia-vida $6\ \text{h}$. Depois de um dia ($24\ \text{h}$), que porcentagem da atividade inicial resta?
---resolution---
$$n = \frac{24}{6} = 4 \qquad\Rightarrow\qquad \text{fração} = \frac{1}{2^4} = \frac{1}{16} = 6{,}25\,\%$$

A meia-vida curta é uma vantagem para o paciente: a radioatividade desaparece depressa, expondo o corpo por pouco tempo.

**Resposta:** $6{,}25\,\%$.
:::

:::simulator radioactive-decay {"mass":100,"halfLife":8,"time":24}
Quanto resta do traçador
Use o simulador com uma meia-vida de 8 dias, como a do iodo-131, e acompanhe a quantidade que resta ao longo do tempo. Em três meias-vidas, restam 12,5% do material.
:::

:::real_world_application O acidente de Goiânia
Em setembro de 1987, em Goiânia, uma cápsula de **césio-137** de um aparelho de radioterapia abandonado foi aberta por catadores de sucata. O pó azulado e brilhante atraiu curiosos, que o espalharam pelas casas e pelo corpo. Quatro pessoas morreram em semanas, e centenas foram contaminadas. Foi o maior acidente radiológico do mundo fora de usinas nucleares, e deixou lições sobre a necessidade de controle rigoroso das fontes radioativas e de informação à população.
:::

:::curiosity Quanto de radiação recebemos naturalmente
Todos recebemos radiação natural: dos raios cósmicos, do solo e das rochas (urânio, tório, radônio) e até do nosso corpo (potássio-40 e carbono-14). A dose média anual é de cerca de $2$ a $3\ \text{mSv}$ (milisieverts, a unidade que mede o efeito biológico da radiação). Uma radiografia de tórax equivale a cerca de $0{,}1\ \text{mSv}$, ou seja, alguns dias de radiação natural.
:::
