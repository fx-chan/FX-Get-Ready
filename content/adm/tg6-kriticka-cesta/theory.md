## Kritická cesta

**Zadanie:** úlohy s časmi a závislosťami (stĺpec „Rel“ = ktoré úlohy musia byť hotové predtým). Úlohy robia pracovníci (procesory) $P_1, P_2, \dots$

1. Nakreslite orientovaný graf: **Start** → úlohy → **End**, šípka znamená „musí byť skôr“.
2. **Kritický čas** úlohy (v hranatých zátvorkách) počítame **odzadu**: End = [0]; úloha = jej čas + najväčší kritický čas spomedzi úloh, ktoré po nej nasledujú.
3. **Kritická cesta** = cesta Start → End s najväčším súčtom časov. Jej dĺžka (kritický čas Startu) je najkratší možný čas celého projektu, aj keby sme mali neobmedzene veľa pracovníkov.
4. **Priemerný čas** $\bar t = \frac{\Sigma \text{ časov}}{p}$, kde $p$ je počet pracovníkov.
5. **Rozvrh (algoritmus kritickej cesty):** úlohy zoradíme podľa kritického času zostupne (pri zhode abecedne). Keď je pracovník voľný, vezme **pripravenú** úlohu (všetky predchodkyne hotové) s najväčším kritickým časom. Ak nie je pripravená žiadna, čaká (×).

::: drill dg-kriticky-cas

## Príklad z cvičenia

| úloha | čas | Rel | kritický čas |
|---|---|---|---|
| f | 4 | – | **13** |
| b | 2 | – | 5 |
| d | 2 | – | 7 |
| v | 3 | d | 5 |
| c | 6 | f | **9** |
| s | 3 | b, c | **3** |
| t | 2 | v, c | 2 |
| Σ | 22 | | |

<div class="tgw">
<figure><div id="cpEx" style="width:440px;max-width:100%"></div><figcaption>čas · [kritický čas]; ▶ = Start, ■ = End; červená = kritická cesta</figcaption></figure>
<div class="scroll" id="cpGantt"></div>
</div>

Kritická cesta: Start → f → c → s → End = 4 + 6 + 3 = **13**. Priemerný čas pre 2 procesory: 22 / 2 = 11. Keďže 13 > 11, projekt potrvá aspoň 13 a rozvrh 13 je optimálny.

> V poznámkach je pri $c$ napísané [3], správne je **[9]** = 6 + 3 (inak by $f$ nemohlo mať [13]). $P_2$ v poznámkach začína b, b, d, d; podľa algoritmu má $d$ prednosť (7 > 5), výsledný čas 13 je však rovnaký.

## Je rozvrh optimálny?

**Dolný odhad** = $\max\left(\text{kritický čas}, \left\lceil \frac{\Sigma}{p} \right\rceil\right)$. Žiadny rozvrh nemôže byť kratší.

- Rozvrh = dolný odhad → **optimálny**.
- Rozvrh > dolný odhad → optimalitu **nevieme potvrdiť** (lepší rozvrh môže, ale nemusí existovať).

Viac procesorov pomôže len po kritický čas: na cvičení 2 procesory → 18 ($\bar t = 17{,}5$), 3 procesory → 15 = kritický čas, teda optimum.

::: quiz
Súčet časov úloh je 30, máme 3 pracovníkov, kritický čas je 12. Aký je dolný odhad trvania projektu?
- [ ] 10
- [x] 12
- [ ] 30
- [ ] 42
> $\max(12, 30/3) = \max(12, 10) = 12$.
:::

## Cvičenie 10: záhrada (zadanie tabuľkou)

<div class="tgw">
<div class="scroll" id="cpGardenT"></div>
<div class="player" id="cpGarden"></div>
</div>

> **Pozor (2 procesory):** prísne podľa priority vyjde rozvrh 19. Na cvičení $P_2$ začal úlohou $b$ (hoci $i$ má vyššiu prioritu) a vyšlo **18** = dolný odhad $\max(15, \lceil 17{,}5 \rceil)$, takže ten rozvrh je optimálny. Algoritmus kritickej cesty je heuristika a optimum nezaručuje. Na písomke postupujte podľa priority a potom porovnajte s dolným odhadom.

## Vzorová písomka, úloha 5

Zadanie grafom ($a$ 2, $b$ 3, $c$ 5, $d$ 7 po $a, b$; $e$ 2 po $c$; $f$ 4 po $d$; $g$ 3 po $d, e$; $h$ 4 po $f, e$):

<div class="tgw">
<div class="player" id="cpExG"></div>
</div>

Zadanie tabuľkou:

<div class="tgw">
<div class="scroll" id="cpExTT"></div>
<div class="player" id="cpExT"></div>
</div>

## Trenažér

<div class="tgw trainer">
<h3>✎ Trenažér: kritická cesta a rozvrh</h3>
<p class="hint">Doplňte kritické časy, kritický čas projektu, priemerný čas Σ/p, dĺžku rozvrhu (2 alebo 3 procesory) a či je optimálny. „Zadanie len tabuľkou“ skryje graf, nakreslite si ho sami.</p>
<div class="gen" id="genCp"></div>
</div>
