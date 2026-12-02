### 1. Hamiltonovská kružnica (1a–1d)

Každý riadok je jedna kópia grafu; nová hrana je hrubšia a má farbu kroku.

<div class="tgw">
<div data-ham="PXH nn,cl demo"></div>
</div>

- **Nearest neighbor z A:** A→F (4), F→C (8), C→E (5), E→D (3), D→B (6), návrat B→A (12). Kružnica **A-F-C-E-D-B-A = 38**.
- **Cheapest link:** DE (3) ✓, AF (4) ✓, CE (5) ✓, BD (6) ✓, AC (7) ✓ – teraz je to cesta B-D-E-C-A-F (25). CF (8) ✗ (C by mal 3 hrany), AE (9) ✗ (A), BC (10) ✗ (C), BF (11) ✓ uzavrie kružnicu **A-F-B-D-E-C-A = 36**.
- Cheapest link dal kratšiu kružnicu. Obe metódy sú heuristiky, optimum nezaručujú.

### 2. Dijkstrov algoritmus (2a–2c)

<div class="tgw">
<div class="player" data-dij="PXD x y"></div>
</div>

Poradie fixovania: **x, d, a, e, h, i, b, f, j, c, g, y** (W: 0, 2, 4, 6, 8, 9, 10, 11, 13, 14, 15, 17). Vrchol $i$ dostane 9 už z $e$ ($6 + 3$); cez $h$ by to bolo tiež $8 + 1 = 9$, čo nie je menšie, takže predchodca ostane $e$.

Cesta odzadu: $y \leftarrow j \leftarrow f \leftarrow e \leftarrow d \leftarrow x$, teda **x-d-e-f-j-y = 2 + 4 + 5 + 2 + 4 = 17**.

### 3. Kritická cesta (3a–3f)

<div class="tgw">
<div data-cptab="PXC"></div>
<div data-cp="PXC"></div>
</div>

- Kritické časy odzadu: j = 3, i = 4 + 3 = 7, g = 5 + 3 = 8, h = 2 + 7 = 9, f = 3 + 7 = 10, d = 4 + 8 = 12, c = 2 + 10 = 12, e = 6 + max(8, 9) = 15, a = 3 + max(12, 10) = 15, b = 5 + 15 = 20.
- Kritická cesta **b → e → h → i → j = 20**.
- Σ = 37, $\bar t = 37 / 2 = 18{,}5$, dolný odhad $\max(20, 19) = 20$.
- Rozvrh: v čase 0 sú pripravené a, b, c → P1 berie b (20), P2 a (15). V čase 3 berie P2 c (12; pri remíze s d rozhoduje abeceda). V čase 5 P1 vezme e (15), P2 d (12). V čase 9 P2 vezme f, v čase 11 P1 h, v čase 12 P2 g, v čase 13 P1 i, v čase 17 P1 j. P2 od 17 čaká.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| P1 | b | b | b | b | b | e | e | e | e | e | e | h | h | i | i | i | i | j | j | j |
| P2 | a | a | a | c | c | d | d | d | d | f | f | f | g | g | g | g | g | × | × | × |

Rozvrh trvá **20** = dolný odhad, takže je **optimálny**.

### 4. Kostra (4a–4c)

<div class="tgw">
<div class="player" data-mst="PXK a prim,kruskal"></div>
</div>

- **Prim z a:** ab (3) → xb (4) → bd (5) → cd (2) → be (7) → eg (1) → dh (11) → af (14) → fy (16). Poradie vrcholov **a, b, x, d, c, e, g, h, f, y**.
- **Kruskal:** eg 1 ✓, cd 2 ✓, ab 3 ✓, xb 4 ✓, bd 5 ✓, xa 6 ✗, be 7 ✓, ae 8 ✗, xc 9 ✗, dg 10 ✗, dh 11 ✓, gh 12 ✗, ch 13 ✗, af 14 ✓, ef 15 ✗, fy 16 ✓. Preskočí **7** hrán.
- Váha = 1 + 2 + 3 + 4 + 5 + 7 + 11 + 14 + 16 = **63**.

### 5. Fermatov bod a Steinerova sieť (5a–5d)

<div class="tgw">
<div class="player" data-steiner="PXS"></div>
</div>

- Vzdialenosti: AD = √20 ≈ 4,47, AB = √26 ≈ 5,10, BC = √32 ≈ 5,66, BD = √34 ≈ 5,83, CD = √50 ≈ 7,07, AC = √90 ≈ 9,49. Kostra AD + AB + BC = **15,23**.
- Uhol DAB ≈ 75° < 120° (trojuholník ABD má všetky uhly menšie ako 120°), uhol ABC ≈ 124° nie. Fermatov bod pridáme pri **A**.
- Trojuholník ABD: strany² 20, 26, 34, obsah 11. Sieť cez F: $\sqrt{(20 + 26 + 34)/2 + 2\sqrt3 \cdot 11} = \sqrt{78{,}11} \approx$ **8,84** (to je aj dĺžka |B′D| z konštrukcie).
- Úspora 4,47 + 5,10 − 8,84 = 0,73; Steinerova sieť po 1. iterácii **15,23 − 0,73 = 14,49**.
