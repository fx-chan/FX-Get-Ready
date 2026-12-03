## Stromy

**Strom** je súvislý graf bez cyklov (acyklický). **Les** je graf, ktorého každý komponent je strom. Strom môže mať zvolený **koreň**; vrcholy so stupňom 1 sú **listy**. Príklad: rozhodovací (pravdepodobnostný) strom.

Vlastnosti stromu s $n$ vrcholmi:

1. má $n - 1$ hrán;
2. súčet stupňov je $2(n - 1) = 2n - 2$;
3. pre $n \ge 2$ má aspoň 2 listy;
4. každý súvislý graf s $n$ vrcholmi a $n - 1$ hranami je strom;
5. medzi ľubovoľnými dvoma vrcholmi existuje **práve jedna** cesta;
6. odstránením ľubovoľnej hrany prestane byť súvislý.

**Podgraf** $H$ grafu $G$ obsahuje niektoré vrcholy a hrany: $V(H) \subseteq V(G)$, $E(H) \subseteq E(G)$.

**Kostra** (spanning tree) je podgraf, ktorý obsahuje **všetky vrcholy** ($V(H) = V(G)$) a je stromom; nemusí obsahovať všetky hrany. **Minimálna kostra** má najmenší súčet váh (napríklad najlacnejšie prepojenie všetkých domov káblom).

::: quiz
Koľko hrán má kostra grafu s 12 vrcholmi?
- [ ] 10
- [x] 11
- [ ] 12
- [ ] závisí od grafu
> Kostra je strom a strom s $n$ vrcholmi má $n - 1$ hrán.
:::

::: drill dg-les

## Kruskalov algoritmus

Vstup: ohodnotený súvislý graf.

1. Nájdite hranu s najmenšou váhou.
2. Opakujte krok 1 tak, aby ste pospájali všetky vrcholy a zároveň **nevznikol cyklus**.
3. Spočítajte váhu kostry.

Hotovo je, keď máte $n - 1$ hrán. Pri rovnakých váhach je poradie ľubovoľné; kostra môže vyjsť iná, ale váha je vždy rovnaká.

Príklad z cvičenia krok po kroku (prepínačom zmeníte algoritmus):

<div class="tgw">
<div class="player" data-mst="DG j kruskal,prim,boruvka"></div>
</div>

Výsledok: 5·1 + 3·2 + 3·3 + 2·4 + 1·5 = **33**, 14 hrán pre 15 vrcholov. Zhoduje sa s poznámkami.

::: quiz
Kedy Kruskalov algoritmus hranu nepridá?
- [x] keď by vytvorila cyklus
- [ ] keď má najväčšiu váhu
- [ ] keď spája dva listy
- [ ] keď vrchol už má 2 hrany
> V kostre nesmie byť cyklus. Podmienka „najviac 2 hrany na vrchol“ patrí ku cheapest link (hamiltonovská kružnica), nie ku kostre.
:::

## Primov a Borůvkov algoritmus

**Primov algoritmus** (1930 Vojtěch Jarník, 1957 R. C. Prim, 1959 Dijkstra). Vstup: ohodnotený súvislý graf.

1. Zvoľte koreň (ak nie je daný, ľubovoľný): $T = \{\text{koreň}\}$.
2. $S$ = množina hrán, ktoré spájajú vrchol z $T$ s vrcholom mimo $T$.
3. Z $S$ vyberte hranu s najmenšou váhou a jej druhý koniec pridajte do $T$ (cyklus tak nevznikne).
4. Opakujte kroky 2–3, kým $V(T) = V(G)$.

Strom „rastie“ z jedného vrchola. Na cvičení sa zapisuje $T = \{\dots\}$, $S = \{\dots\}$ → vybraná hrana.

**Borůvkov algoritmus.** Vstup: ohodnotený súvislý graf.

1. Každý vrchol je samostatný komponent.
2. Z **každého** komponentu pridajte najlacnejšiu hranu, ktorá z neho vychádza.
3. Ak je výsledok súvislý, je to minimálna kostra; inak opakujte krok 2 s novými komponentmi.

| | Kruskal | Prim | Borůvka |
|---|---|---|---|
| princíp | všetky hrany od najlacnejšej | rastie jeden strom od koreňa | všetky komponenty naraz, v kolách |
| kontrola | nevznikne cyklus | hrana z $T$ von | najlacnejšia hrana von z komponentu |

## Vzorová písomka, úloha 6: Kruskal aj Prim

Prepnite algoritmus a klikajte ▶. Pri Prime vidíte množiny $T$ a $S$ presne ako na cvičení. Graf je ten istý ako pri Dijkstrovi (úloha 4).

<div class="tgw">
<div class="player" data-mst="XG x kruskal,prim,boruvka"></div>
</div>

<details class="solution" markdown="1">
<summary>Zápis na písomku</summary>

**Kruskal:** xa (2) ✓, dg (2) ✓, ef (2) ✓, hy (2) ✓, af (3) ✓, gh (3) ✓, xb (4) ✓, ae (4) ✗ cyklus, eg (4) ✓, de (5) ✗, gy (5) ✗, xc (6) ✓.

**Prim s koreňom $x$:**

- $T = \{x\}$, $S = \{xa(2), xb(4), xc(6), xd(10)\}$ → xa
- $T = \{x, a\}$, $S = \{af(3), xb(4), ae(4), xc(6), ab(7), xd(10)\}$ → af
- $T = \{x, a, f\}$ → ef (2), potom xb (4), eg (4), dg (2), gh (3), hy (2), xc (6)

Váha kostry = 2 + 3 + 2 + 4 + 4 + 2 + 3 + 2 + 6 = **28** (9 hrán pre 10 vrcholov).

</details>

## Príklad z prednášky: viac minimálnych kostier

<div class="tgw">
<div class="player" data-mst="LG a prim,kruskal,boruvka"></div>
</div>

Hrany $bf$, $bd$ a $fg$ majú všetky váhu 3 a vyberáme z nich dve. Preto existujú 3 rôzne minimálne kostry, všetky s váhou **17**.

## Graf zadaný tabuľkou

Chceme vybudovať optickú sieť medzi mestami. V tabuľke sú vzdialenosti v km, cena za 1 km je 15 000 €. Aké budú celkové náklady? Tabuľka je symetrická, stačí čítať horný trojuholník. Zelené bunky sú hrany kostry.

<div class="tgw">
<div class="figrow">
<div class="scroll" id="cityMx"></div>
<figure><div id="cityFig" style="width:330px;max-width:100%"></div></figure>
</div>
<div id="cityTxt"></div>
</div>

<details class="solution" markdown="1">
<summary>Navyše z prednášky: Steinerov strom a Fermatov bod</summary>

**Problém najkratšej siete:** ak smieme pridať nové body, sieť môže byť kratšia ako minimálna kostra. **Fermatov bod** trojuholníka je bod s minimálnym súčtom vzdialeností k vrcholom (ak sú všetky uhly menšie ako 120°; inak je to vrchol s uhlom aspoň 120°).

**Torricelliho konštrukcia:** nad stranami $AB$, $AC$, $BC$ zostrojte rovnostranné trojuholníky s novými vrcholmi $X$, $Y$, $Z$ a spojte ich s protiľahlými vrcholmi; priesečník je Fermatov bod.

**Steinerov strom:** 1) nájdite minimálnu kostru; 2) pre trojice vrcholov s uhlom menším ako 120° pridajte Fermatov bod; 3) ak sa sieť skráti, ponechajte ho; 4) opakujte, kým sa riešenie zlepšuje.

</details>

## Trenažér: minimálna kostra

<div class="tgw trainer">
<h3>✎ Trenažér: minimálna kostra</h3>
<p class="hint">Vyberte algoritmus a spôsob zadania (graf / tabuľka). Klikajte na hrany alebo bunky tabuľky. Riešenie ukáže postup zvoleného algoritmu (pri Prime množiny T a S).</p>
<div class="gen" id="genKr"></div>
</div>

## Prehľadávanie do hĺbky a do šírky

Strom (alebo graf) môžeme systematicky prejsť dvoma spôsobmi. Na písomke je to úloha 7.


**Prehľadávanie do hĺbky – DFS (depth-first).** Ideme čo najhlbšie: z vrchola hneď do prvého nenavštíveného suseda. Keď nemáme kam ísť, **vrátime sa** o krok späť. Pomôcka: **zásobník** (stack, LIFO – posledný dnu, prvý von).

**Prehľadávanie do šírky – BFS (breadth-first).** Ideme po vrstvách: najprv všetci susedia štartu, potom ich susedia atď. Pomôcka: **front** (queue, FIFO – prvý dnu, prvý von).

Poradie susedov: v strome zľava doprava, v grafe abecedne (ak zadanie nehovorí inak). Každý vrchol zapíšeme iba raz.

::: quiz
Ktorá dátová štruktúra patrí k prehľadávaniu do šírky?
- [ ] zásobník (LIFO)
- [x] front (FIFO)
- [ ] halda
> BFS spracúva vrcholy v poradí, v akom ich objavil: prvý objavený je prvý spracovaný.
:::

::: drill dg-poradie

## Vzorová písomka, úloha 7

Strom s koreňom 3, deti sú nakreslené zľava doprava:

<div class="tgw">
<figure><div id="treeFig" style="width:760px;max-width:100%"></div></figure>
</div>

<details class="solution" markdown="1">
<summary>Riešenie</summary>

**DFS:** 3, 1, 0, 2, 5, 8, 13, 19, 14, 15, 18, 16, 4, 6, 12, 17, 20, 7, 9, 11, 21, 10

**BFS:** 3, 1, 4, 0, 14, 16, 6, 7, 10, 2, 8, 15, 18, 12, 17, 20, 9, 5, 13, 19, 11, 21

</details>

<div class="tgw">
<div id="treeTxt"></div>
</div>

## Trenažér: DFS a BFS

<div class="tgw trainer">
<h3>✎ Trenažér: DFS a BFS</h3>
<p class="hint">Zapíšte poradie vrcholov, napr. <code>C, A, B, …</code>. Susedov berte abecedne.</p>
<div class="gen" id="genSearch"></div>
</div>
