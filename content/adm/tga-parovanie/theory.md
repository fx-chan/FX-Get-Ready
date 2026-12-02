> Látka 12. prednášky. **Na písomke 2 nebude**, na písomku sa pripravte v [bloku 17](/adm/tg9-pisomka/).

## Párovanie

**Párovanie** (matching) v grafe $G = (V, E)$ je množina hrán $M \subseteq E$, v ktorej **žiadne dve hrany nemajú spoločný vrchol**. Takéto hrany voláme **nezávislé**.

Použitie: zoznamka, sprostredkovanie služieb, prideľovanie úloh zamestnancom (každý vie robiť len niektoré úlohy, nikto nerobí dve naraz), výber spolubývajúcich, rozvrh predmetov.

## Bipartitné grafy

Graf je **bipartitný**, ak sa jeho vrcholy dajú rozdeliť do dvoch disjunktných množín $X$ a $Y$ tak, že každá hrana má jeden koniec v $X$ a druhý v $Y$. Píšeme $G = (X \cup Y, E)$.

- **Kritérium:** graf je bipartitný práve vtedy, keď **nemá kružnicu nepárnej dĺžky** (napr. trojuholník). Mriežka je bipartitná: vrcholy zafarbíme šachovnicovo.
- **Kompletný bipartitný graf** $K_{m,n}$: $|X| = m$, $|Y| = n$ a každý vrchol z $X$ je spojený s každým z $Y$; má $m \cdot n$ hrán.

Príklad z prednášky: zamestnanci $X = \{D, J, K, L, T\}$ a úlohy $Y$ (sušienky, etikety, cukríky, sirup), hrana = zamestnanec vie úlohu robiť.

::: quiz
Je trojuholník $K_3$ bipartitný?
- [ ] áno
- [x] nie
> Trojuholník je kružnica dĺžky 3 (nepárna). Dva jeho vrcholy by vždy padli do tej istej množiny a hrana medzi nimi by porušila definíciu.
:::

## Druhy párovaní

Nech $M$ je párovanie v $G = (X \cup Y, E)$. Vrchol je **saturovaný**, ak je koncom niektorej hrany z $M$, inak je **nesaturovaný**.

1. $M$ je **maximálne** (maximal), ak sa nedá rozšíriť pridaním ďalšej hrany.
2. $M$ je **maximum** (najväčšie), ak má najviac hrán zo všetkých párovaní. Každé maximum je maximálne, opačne to neplatí.
3. $M$ je **perfektné**, ak je saturovaný **každý** vrchol (potrebuje $|X| = |Y|$). Perfektné párovanie je automaticky maximum.
4. $M$ je **X-matching**, ak je saturovaný každý vrchol z $X$ (Y-matching analogicky).

::: drill dg-pojmy

## Algoritmus augmentujúcej cesty

Hľadá **najväčšie** párovanie v bipartitnom grafe.

1. Nájdite ľubovoľné začiatočné párovanie $M$.
2. $U$ = nesaturované vrcholy z $X$. Ak $U = \emptyset$, $M$ je X-matching, koniec.
3. Vyberte $x \in U$ a pozrite jeho susedov $N(x)$.
4. Ak je niektorý sused $y$ nesaturovaný, pridajte hranu $xy$ do $M$.
5. Inak hľadajte **striedavú cestu** z $x$: hrana mimo $M$, hrana v $M$, hrana mimo $M$, … Ak končí v nesaturovanom vrchole, je to **augmentujúca cesta**: hrany na nej vymeníme (z $M$ von, ostatné do $M$) a párovanie sa zväčší o 1.
6. Ak z $x$ žiadna augmentujúca cesta nevedie, $x$ ostane nesaturovaný. Pokračujte ďalším vrcholom z $U$.

Príklad z prednášky (modrá = $M$, červená = augmentujúca cesta, oranžové = nesaturované vrcholy z $X$):

<div class="tgw">
<div class="player" data-aug="1"></div>
</div>

**Hallova veta (1935, Philip Hall; „marriage theorem“).** Bipartitný graf $G = (X \cup Y, E)$ má X-matching práve vtedy, keď pre **každú** podmnožinu $S \subseteq X$ platí

$$|S| \le |N(S)|,$$

kde $N(S)$ je množina všetkých susedov vrcholov z $S$. Ak nájdete jedinú $S$ s $|N(S)| < |S|$, X-matching neexistuje.

::: quiz
V grafe sú dva vrcholy $a, c \in X$, ktorých jediný sused je $h$. Existuje X-matching?
- [ ] áno, ak je $|X| \le |Y|$
- [x] nie
> $S = \{a, c\}$ má $N(S) = \{h\}$, teda $|N(S)| = 1 < 2 = |S|$. Hallova podmienka neplatí.
:::

## Trenažér: maximálne párovanie

<div class="tgw trainer">
<h3>✎ Trenažér: párovanie a Hallova veta</h3>
<p class="hint">Klikajte na hrany. Riešenie ukáže algoritmus augmentujúcej cesty a podmnožinu S, ktorá porušuje Hallovu podmienku (ak existuje).</p>
<div class="gen" id="genMatch"></div>
</div>

## Stabilné párovanie

Každý účastník má **poradie preferencií**. Perfektné párovanie je **stabilné**, ak neexistuje dvojica, ktorá by **obaja** radšej boli spolu ako so svojimi súčasnými partnermi. Takú dvojicu voláme blokujúca.

**Gale–Shapleyho algoritmus** (vstup: preferencie, $n$ mužov a $n$ žien):

1. Každý muž dá ponuku žene, ktorá je u neho na najvyššom mieste a ešte ho neodmietla.
2. Ak má každá žena jednu ponuku, priradenie je stabilné, koniec.
3. Žena s viacerými ponukami (vrátane toho, koho už drží) si ponechá najlepšiu podľa svojho poradia a ostatných odmietne.
4. Odmietnutí muži dajú ponuku ďalšej žene vo svojom zozname; opakujte kroky 2–4.

Výsledok je vždy stabilný. Je najlepší pre stranu, ktorá dáva ponuky: keď ponuky dávajú ženy, dostane každá svoju prvú voľbu.

Príklad z prednášky, ponuky dávajú muži (R = Rob, S = Stan, T = Ted, W = Will; a = Anne, b = Brenda, c = Carol, d = Diana):

<div class="tgw">
<div data-gs="men"></div>
</div>

Ponuky dávajú ženy:

<div class="tgw">
<div data-gs="women"></div>
</div>

<div class="tgw trainer">
<h3>✎ Trenažér: Gale–Shapley</h3>
<p class="hint">Náhodné preferencie 4 × 4. Riešenie vypíše všetky kolá.</p>
<div class="gen" id="genGS"></div>
</div>

> Ďalšia téma prednášky: **toky v sieťach** (Ford–Fulkerson).
