## Hamiltonovské grafy

**Hamiltonovská kružnica (cyklus)** je uzavretá cesta, ktorá prejde **každým vrcholom práve raz**. Graf, ktorý ju má, je **hamiltonovský**. Ak sa na štart nevrátime, ide o **hamiltonovskú cestu**.

Rozdiel oproti Eulerovi: Euler = každá **hrana** raz, Hamilton = každý **vrchol** raz. Pre Hamiltona neexistuje jednoduchá podmienka typu „práve vtedy, keď“, máme len nutné a postačujúce podmienky.

**Nutné podmienky.** Ak niektorá neplatí, graf **nie je** hamiltonovský:

1. graf je súvislý;
2. žiadny vrchol nemá stupeň menší ako 2: $d(v) \ge 2$;
3. graf nemá **rezný vrchol** (v poznámkach „neodstrániteľný vrchol“): vrchol, po ktorého odstránení sa graf rozpadne.

**Postačujúca podmienka (Diracova veta).** Ak $n \ge 3$ a pre každý vrchol platí $d(v) \ge \frac{n}{2}$, graf **je** hamiltonovský. Ak podmienka neplatí, **nevieme**: graf môže, ale nemusí byť hamiltonovský.

<div class="tgw">
<div class="figrow">
<figure><div data-g="bow" style="width:150px"></div><figcaption>A je rezný vrchol → nie je hamiltonovský (ale je eulerovský)</figcaption></figure>
<figure><div id="hamC6" style="width:160px"></div><figcaption>C₆: d = 2 &lt; 6/2, Dirac neplatí, a predsa je hamiltonovský</figcaption></figure>
<figure><div data-g="k33" style="width:220px"></div><figcaption>K₃,₃: d = 3 ≥ 6/2 → podľa Diraca hamiltonovský</figcaption></figure>
</div>
</div>

**Úplný graf** $K_n$ ($n \ge 3$) je vždy hamiltonovský a má $\frac{(n-1)!}{2}$ rôznych hamiltonovských kružníc: $K_4$ → 3, $K_5$ → 12, $K_6$ → 60, $K_{10}$ → 181 440. V orientovanom úplnom grafe je ich $(n-1)!$, lebo smer obehu už rozlišujeme.

::: quiz
Graf má 6 vrcholov a každý má stupeň 3. Čo vieme povedať?
- [x] je hamiltonovský (Dirac)
- [ ] nie je hamiltonovský
- [ ] nedá sa rozhodnúť
> $n = 6 \ge 3$ a $d(v) = 3 \ge \frac{6}{2}$, takže podľa Diracovej vety je hamiltonovský.
:::

::: quiz
Graf má rezný vrchol (po jeho odstránení sa rozpadne). Je hamiltonovský?
- [ ] áno, vždy
- [x] nie
- [ ] nedá sa rozhodnúť
> Kružnica by cez rezný vrchol musela prejsť dvakrát. Nemať rezný vrchol je nutná podmienka.
:::

## Obchodný cestujúci

**Úloha:** v ohodnotenom úplnom grafe nájsť hamiltonovskú kružnicu s **najmenšou váhou** (kuriér má navštíviť všetky mestá a vrátiť sa).

**Hrubá sila** (všetky možnosti) dá vždy optimum, ale kružníc je $\frac{(n-1)!}{2}$ a pre veľké $n$ je to nepoužiteľné. Preto používame **heuristiky**: sú rýchle, ale **nemusia** nájsť optimum.

Hrubá sila na $K_4$ z cvičenia:

<div class="tgw">
<div class="figrow">
<figure><div id="k4w" style="width:200px"></div></figure>
</div>
</div>

| kružnica | váha |
|---|---|
| A–B–C–D–A (= A–D–C–B–A) | 6 + 5 + 3 + 1 = 15 |
| A–C–D–B–A (= A–B–D–C–A) | 2 + 3 + 4 + 6 = 15 |
| **A–D–B–C–A** (= A–C–B–D–A) | **1 + 4 + 5 + 2 = 12** ✓ |

V poznámkach je 6 riadkov, ale každá kružnica je tam dvakrát (raz v opačnom smere), takže rôzne sú len 3 = $\frac{(4-1)!}{2}$.

::: drill dg-pocet-kruznic

## Heuristiky

**Nearest neighbor (najbližší sused)**

1. Vyberte štartovací vrchol.
2. Choďte po hrane s najmenšou váhou do **nenavštíveného** vrchola.
3. Opakujte krok 2, kým nenavštívite všetky vrcholy.
4. Uzavrite kružnicu poslednou hranou do štartu a spočítajte váhu.

**Repetitive nearest neighbor (opakovaný NN):** urobte NN z **každého** vrchola a vyberte najlacnejšiu kružnicu. Ak treba začať v konkrétnom vrchole, len ju prepíšte od neho (kružnica je tá istá).

**Cheapest link (najlacnejšia hrana)**

1. Hrany berte od najlacnejšej.
2. Hranu pridajte, len ak a) žiadny vrchol nebude mať 3 hrany a b) neuzavrie sa cyklus skôr, než prejdeme všetky vrcholy.
3. Po $n$ hranách máte kružnicu, spočítajte váhu.

**Nearest insertion (najbližšie vloženie)**

1. Vyberte najlacnejšiu hranu $u$–$v$.
2. Pridajte vrchol $x$ s najmenším $w(u,x) + w(v,x)$: vznikne trojuholník.
3. Pre každý zvyšný vrchol $x$ a každú hranu $a$–$b$ kružnice vypočítajte zmenu váhy $w(a,x) + w(x,b) - w(a,b)$ a vložte vrchol s najmenšou zmenou medzi $a$ a $b$.
4. Opakujte krok 3, kým nepoužijete všetky vrcholy.

Postup podľa cvičenia v skutočnosti zodpovedá „cheapest insertion“ (najlacnejšie vloženie), na písomke ho však volajte tak, ako na cvičení.

## Graf z cvičenia: K₅

Vyberte algoritmus (a štart). Kružnica sa zvýrazní a pod grafom sa zobrazí celý postup.

<div class="tgw">
<div class="player" id="tspDemo"></div>
</div>

Výsledky z cvičenia: NN z $A$ = 48; NN z $B, C, D, E$ = 40; cheapest link = 40; nearest insertion = 40; optimum (hrubá sila) = 40. NN z $A$ je teda horší: heuristika nezaručuje optimum.

::: quiz
Nájde metóda najbližšieho suseda vždy najlacnejšiu kružnicu?
- [ ] áno
- [x] nie
> Je to heuristika. Na cvičení dal NN z $A$ váhu 48, optimum bolo 40.
:::

## Cesta vs. kružnica

**Kružnica** prejde všetky vrcholy a vráti sa do štartu ($n$ hrán). **Cesta** prejde všetky vrcholy, ale nevracia sa ($n - 1$ hrán).

- **Nearest neighbor:** cesta = postupnosť pred uzavretím; kružnica = pridáme ešte hranu späť do štartu.
- **Cheapest link:** keď máme $n - 1$ hrán, je to hamiltonovská **cesta**; ďalšia povolená hrana (spojí jej konce) uzavrie **kružnicu**.
- **Nearest insertion:** vytvára kružnicu; cestu dostaneme tak, že z kružnice vynecháme najdrahšiu hranu.

::: drill dg-cesta-nn

## Orientovaný graf (digraf)

Medzi $A$ a $B$ sú dve šípky s rôznou váhou: $A \to B$ a $B \to A$.

- **NN:** z aktuálneho vrchola ideme po najlacnejšej **vychádzajúcej** šípke do nenavštíveného vrchola.
- **Cheapest link:** berieme šípky od najlacnejšej; z každého vrchola môže **vychádzať najviac 1** a do každého **vchádzať najviac 1** šípka; cyklus sa nesmie uzavrieť predčasne.

Trik z cvičenia: každý vrchol $X$ rozdelíme na $X$ a $X'$ a spojíme ich hranou s váhou 0 (tú musíme použiť). Šípka $X \to Y$ s váhou $w$ sa zmení na neorientovanú hranu $X'$–$Y$ s váhou $w$. Potom hľadáme kružnicu ako v neorientovanom grafe. Na cvičení: A–A′–C–C′–B–B′–D–D′–A = 0 + 15 + 0 + 13 + 0 + 2 + 0 + 6 = 36, teda $A \to C \to B \to D \to A$.

> Vo vzorovej písomke (úlohy 2 a 3) sa tri váhy v strede obrázka $K_6$ prekrývajú a nedajú sa prečítať, preto tu nie sú prepísané. Postup je rovnaký ako v trenažéri nižšie.

## Trenažér

<div class="tgw trainer">
<h3>✎ Trenažér: hamiltonovská kružnica a cesta</h3>
<p class="hint">Vyberte algoritmus, prípadne zapnite digraf. Zapíšte kružnicu (<code>A-C-B-E-D-A</code>), cestu (<code>A-C-B-E-D</code>) a ich váhy.</p>
<div class="gen" id="genTsp"></div>
</div>
