**Písomka 2 z teórie grafov** · 5 úloh po 20 bodov · 90 minút. Pomocné tabuľky a kópie grafov nižšie sa nehodnotia, hodnotia sa len odpovede vpravo.

### 1. Hamiltonovská kružnica (20 b)

V grafe $K_6$ nájdite hamiltonovskú kružnicu dvoma metódami: v ľavom stĺpci **nearest neighbor** so štartom v **A**, v pravom **cheapest link**. Každú iteráciu kreslite do novej kópie grafu inou farbou (klikaním na hrany; ✗ prečiarkne odmietnutú hranu).

<div class="tgw">
<div data-ham="PXH nn,cl exam"></div>
</div>

### 2. Dijkstrov algoritmus (20 b)

Nájdite najkratšiu cestu z **x** do **y**. Všetky fázy opíšte pomocou hodnotiacich funkcií (tabuľka má 12 riadkov). Do bunky píšte predchodcu a W, napr. `d6`.

<div class="tgw">
<figure><div data-graph="PXD" data-hl="x,y" style="width:420px;max-width:100%"></div></figure>
<div data-dijfill="PXD x y"></div>
</div>

### 3. Kritická cesta, metóda CPM (20 b)

Úlohy, ich časy a predchodcovia sú v tabuľke. Doplňte kritické časy, nájdite kritickú cestu a zostavte rozvrh pre **dvoch pracovníkov** algoritmom kritickej cesty. Pri rovnakom kritickom čase rozhoduje abeceda; keď sú voľní obaja, prvý vyberá P1.

<div class="tgw">
<div data-cpfill="PXC"></div>
</div>

### 4. Kostra grafu (20 b)

Nájdite minimálnu kostru Primovým algoritmom s koreňom **a** (zapíšte poradie pridávania vrcholov) a overte ju Kruskalovým algoritmom.

<div class="tgw">
<div data-krfill="PXK a"></div>
</div>

### 5. Fermatov bod a Steinerova sieť (20 b)

Body $A[1; 1]$, $B[6; 0]$, $C[10; 4]$, $D[3; 5]$ (súradnice v cm). Nájdite minimálnu kostru a urobte **1. iteráciu** Steinerovej siete: v trojuholníku s uhlom menším ako $120^\circ$ nájdite Fermatov bod $F$. Dĺžky zaokrúhlite na 2 desatinné miesta.

<div class="tgw">
<figure><div data-stfig="PXS" style="width:420px;max-width:100%"></div></figure>
</div>
