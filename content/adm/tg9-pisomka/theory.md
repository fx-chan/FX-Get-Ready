## Čo bude na písomke

**5 úloh, 90 minút**, rovnaké typy ako na cvičení 11. Plán: približne 16 minút na úlohu a 10 minút na kontrolu. Ťažšie sú úlohy 2 a 3 (dlhé tabuľky), začnite tou, ktorá vám ide najlepšie.

| úloha | téma | čo treba odovzdať | opakovanie |
|---|---|---|---|
| 1 | hamiltonovská kružnica dvoma metódami | kópie grafu po iteráciách, kružnica a váha z oboch metód | [blok 11](/adm/tg3-hamilton/) |
| 2 | Dijkstrov algoritmus, 12 vrcholov | tabuľka s 12 riadkami, hodnotiace funkcie, cesta a dĺžka | [blok 12](/adm/tg4-dijkstra/) |
| 3 | kritická cesta (CPM) | kritické časy, kritická cesta, rozvrh pre 2 pracovníkov | [blok 14](/adm/tg6-kriticka-cesta/) |
| 4 | kostra grafu | postup algoritmu po krokoch, váha | [blok 13](/adm/tg5-kostra/) |
| 5 | Fermatov bod, Steinerova sieť (1. iterácia) | konštrukcia, nová dĺžka siete | [blok 15](/adm/tg8-steiner/) |

Na písomku si prineste **farebné perá alebo pastelky** (aspoň 5 farieb), pravítko, kružidlo a kalkulačku.

## 1. Hamiltonovská kružnica: dva stĺpce

Na zadaní sú **dva stĺpce** a v každom je ten istý graf nakreslený viackrát pod sebou. V ľavom stĺpci riešite jednou metódou (napr. nearest neighbor), v pravom druhou (napr. cheapest link). **Jedna kópia grafu = jedna iterácia.** Na konci napíšete kružnicu a jej váhu za každú metódu.

Ako kresliť:

1. Pred prvou kópiou si napíšte **legendu farieb**: 1. krok červená, 2. krok modrá, 3. krok zelená…
2. V kópii $k$ najprv obtiahnite všetky hrany z predchádzajúcich krokov **ich pôvodnými farbami**, potom pridajte novú hranu **novou farbou**. Každá kópia tak ukazuje celý stav po $k$ krokoch.
3. Pri cheapest link odmietnuté hrany **prečiarknite ✗** a pripíšte dôvod („3. hrana v C“, „predčasná kružnica“).
4. Pri nearest insertion zrušenú hranu prečiarknite a dve nové nakreslite novou farbou.
5. Ku každej kópii napíšte **priebežný súčet** váh. Posledná kópia je celá kružnica.

Interaktívny hárok funguje rovnako: kliknutím na hranu v kópii ju pridáte farbou tohto kroku, kliknutím na zdedenú hranu ju v tomto kroku zrušíte, v režime ✗ hranu prečiarknete. „Skontrolovať“ označí zelenou správne kroky.

<div class="tgw trainer">
<h3>✎ Hárok s dvoma stĺpcami</h3>
<p class="hint">Vyberte metódy pre oba stĺpce. Váhy sú rôzne, takže každý krok má jednoznačnú odpoveď.</p>
<div class="gen" id="genHam"></div>
</div>

::: quiz
Nearest neighbor a cheapest link dali na tom istom grafe rôzne kružnice. Čo z toho vyplýva?
- [ ] jedna z metód bola použitá nesprávne
- [x] nič zvláštne, obe sú heuristiky a optimum nezaručujú
- [ ] graf nie je hamiltonovský
> Heuristiky často dávajú rôzne výsledky. Lepšia je tá s menšou váhou; optimum zaručí len hrubá sila.
:::

## 2. Dijkstra

Postup aj zápis sú v [bloku 12](/adm/tg4-dijkstra/), tam je aj trenažér s 12 vrcholmi. Na písomke:

- tabuľka má toľko riadkov, koľko je vrcholov (12); fixovaný vrchol v riadku zakrúžkujte,
- pod tabuľku napíšte hodnotiace funkcie každej fázy: $W(v) = W(u) + w(u,v) = \dots < W(v)$ → ZM,
- cestu prečítajte odzadu cez predchodcov a napíšte jej dĺžku.

## 3. Kritická cesta a rozvrh pre dvoch

Zadanie je tabuľka: úloha, čas, predchodcovia. Podrobne v [bloku 14](/adm/tg6-kriticka-cesta/).

1. Nakreslite graf Start → úlohy → End a kritické časy počítajte **odzadu**.
2. Kritická cesta = najdlhšia cesta Start → End.
3. Prioritný zoznam: úlohy podľa kritického času zostupne.
4. Rozvrh: tabuľka s riadkami $P_1$, $P_2$ a stĺpcami 1, 2, 3, … (jednotky času). Voľný pracovník vezme pripravenú úlohu s najväčším kritickým časom; ak žiadna nie je pripravená, píšte ×.
5. Dolný odhad $\max\left(\text{kritický čas}, \left\lceil \frac{\Sigma}{2} \right\rceil\right)$ a rozhodnutie o optimalite.

Vygenerujte si zadanie ako na písomke: 10 úloh, 2 pracovníci, v rozvrhu je aspoň jedno čakanie. Vpravo od tabuľky je graf úloh (Start → úlohy → End); na písomke si ho kreslíte sami, preto ho môžete skryť. Pod generátorom je aj príklad z cvičenia 11.

<div class="tgw">
<div data-cpgen="1"></div>
</div>

<details class="solution" markdown="1">
<summary>Príklad z cvičenia 11 (nákup, upratovanie, varenie; správna dĺžka je 13)</summary>

<div class="tgw">
<div data-cpfill="CT" data-mode="practice"></div>
</div>

</details>

## 4. Kostra

Na cvičení 11 sa kostra hľadala všetkými tromi algoritmami a každý krok mal vlastnú farbu (1. krok ružová, 2. krok tyrkysová…). Odmietnuté hrany sa prečiarkli ✗. Napíšte vždy:

- **Kruskal:** hrany v poradí podľa váhy, pri každej ✓ alebo ✗ (cyklus),
- **Prim:** $T_1 = \{\text{koreň}\}$, $S_1 = \{\dots\}$, $T_2 = T_1 + v$, $S_2 = S_1 + \{\dots\}$, …,
- **Borůvka:** v každom kole najlacnejšia hrana z každého komponentu,
- na konci: váha $= \dots = \dots$

Trenažér je v [bloku 13](/adm/tg5-kostra/).

## 5. Fermatov bod

Jedna iterácia Steinerovej siete: kostra, výber uhla menšieho ako $120^\circ$, Torricelliho konštrukcia a nová dĺžka. Celý postup a trenažér sú v [bloku 15](/adm/tg8-steiner/).

## Písomky z minulých rokov

Zadania druhej písomky z rokov **2023/24** (tri skupiny) a **2025/26** s pôvodnými grafmi a číslami. Každú úlohu riešite v trenažéri s kontrolou a riešením krok za krokom.

| písomka | úlohy |
|---|---|
| 2025/26 | LU rozklad (je v [bloku Písomka](/adm/pisomka/)), hamiltonovská cesta a kružnica: nearest insertion + cheapest link, Dijkstra z $M$ do $D$, kritická cesta pre dvoch pracovníkov |
| 2023/24 A, B, C | eulerovský ťah a okruh (Fleury, Hierholzer), hamiltonovská cesta a kružnica: nearest neighbor + cheapest link, Dijkstra na 20 vrcholoch, kritická cesta pre 3 procesory, kostra Kruskalom a Primom |

Hamiltonovská **cesta**: pri nearest neighbor je to postup bez poslednej hrany späť do štartu, pri cheapest link prvých $n-1$ prijatých hrán, pri nearest insertion z kružnice vynecháme najdrahšiu hranu. Kontrola chce kružnicu aj cestu s ich váhami.

<div class="tgw trainer">
<h3>✎ Úlohy z písomiek 2023/24 a 2025/26</h3>
<div class="gen" id="genPast"></div>
</div>

## Zadaná písomka s riešením

Úloha **Písomka 2 z grafov (zadaná)** v zozname úloh tohto bloku má pevné zadanie a meria čas na serveri (90 minút). Pomocné hárky (dva stĺpce kópií grafu, tabuľka Dijkstru, rozvrh, kostra) sú priamo v zadaní. Po odovzdaní uvidíte body a riešenie krok za krokom s animáciami.

## Generovaná písomka

Každé spustenie vytvorí **novú písomku** s inými grafmi a číslami. Generátor drží rovnakú náročnosť: $K_6$ s rôznymi váhami, kde dve metódy dajú rôzne kružnice; Dijkstra na 12 vrcholoch s cestou aspoň zo 4 hrán a bez remíz; 10 úloh CPM, kde rozvrh pre dvoch obsahuje čakanie; kostra na 10 vrcholoch s rôznymi váhami; 4 body s práve jedným vhodným trojuholníkom pre Fermatov bod.

<div class="tgw">
<div id="genExam"></div>
</div>
