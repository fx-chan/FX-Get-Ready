## Najkratšia sieť

**Úloha:** spojiť body (mestá, domy) sieťou čo najkratšej dĺžky. Ak smieme používať len zadané body, riešením je **minimálna kostra** (blok [13](/adm/tg5-kostra/)). Ak smieme pridať **nové body** (križovatky), sieť býva ešte kratšia. Takú sieť voláme **Steinerova sieť** (Steinerov strom), nové body sú **Steinerove body**.

Vzdialenosť bodov $[x_1; y_1]$ a $[x_2; y_2]$ je $\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$; kostru hľadáme Kruskalom nad všetkými dvojicami bodov.

## Fermatov bod

**Fermatov bod** trojuholníka $ABC$ je bod $F$ s najmenším súčtom vzdialeností $|FA| + |FB| + |FC|$.

- Ak má trojuholník **všetky uhly menšie ako $120^\circ$**, $F$ leží vnútri a každú stranu z neho vidno pod uhlom $120^\circ$: $\angle AFB = \angle BFC = \angle CFA = 120^\circ$.
- Ak má niektorý uhol **aspoň $120^\circ$**, Fermatov bod je **ten vrchol**; nový bod nič neušetrí.

::: drill dg-uhol-120

**Torricelliho konštrukcia** (robí sa pravítkom a kružidlom, na písomke farebne):

1. Na strane $AB$ zostrojte **rovnostranný trojuholník smerom von** (na opačnú stranu, než leží $C$); jeho nový vrchol označte $C'$.
2. Spojte $C'$ s protiľahlým vrcholom $C$.
3. To isté zopakujte na druhej strane, napr. $AC$ → vrchol $B'$, spojte ho s $B$.
4. Priesečník úsečiek $CC'$ a $BB'$ je **Fermatov bod $F$**.

**Dĺžka bez merania.** Úsečka z konštrukcie má presne dĺžku celej siete: $|FA| + |FB| + |FC| = |CC'| = |BB'|$. Na kontrolu slúži aj vzorec ($a, b, c$ sú strany, $S$ obsah):

$$L = \sqrt{\frac{a^2 + b^2 + c^2}{2} + 2\sqrt{3}\,S}$$

::: quiz
Trojuholník má uhly $30^\circ$, $20^\circ$ a $130^\circ$. Aká je najkratšia sieť spájajúca jeho vrcholy?
- [ ] sieť cez bod vnútri, z ktorého vidno strany pod uhlom 120°
- [x] dve kratšie strany, ktoré sa stretajú vo vrchole s uhlom 130°
- [ ] všetky tri strany
> Pri uhle aspoň $120^\circ$ je Fermatov bod priamo vo vrchole, takže sieť sú dve strany pri ňom.
:::

## Steinerova sieť: 1. iterácia

Postup z prednášky (na písomke stačí **jedna iterácia**):

1. Nájdite **minimálnu kostru** zadaných bodov a jej dĺžku.
2. Hľadajte vrchol, v ktorom sa stretajú **dve hrany kostry s uhlom menším ako $120^\circ$** (aj ostatné dva uhly vzniknutého trojuholníka musia byť menšie ako $120^\circ$).
3. V tomto trojuholníku zostrojte Fermatov bod $F$.
4. Obe hrany nahraďte tromi hranami do $F$. Nová dĺžka = kostra − (dve staré hrany) + $|CC'|$.
5. Ak sieť skrátila, ponechajte ju; ďalšie iterácie by opakovali kroky 2–4.

Ak sa dá vybrať viac trojuholníkov, vezmite ten s **najväčšou úsporou**.

Príklad: $A[1; 1]$, $B[7; 2]$, $C[9; 6]$, $D[3; 6]$. Klikajte ▶:

<div class="tgw">
<div class="player" data-steiner='{"A":[1,1],"B":[7,2],"C":[9,6],"D":[3,6]}'></div>
</div>

Kostra má dĺžku $15{,}51$. Uhly pod $120^\circ$ sú dva: pri $B$ (úspora $0{,}88$) a pri $A$ (úspora $1{,}17$), takže vyberieme $A$. Sieť po 1. iterácii má $15{,}51 - 1{,}17 = 14{,}35$.

<details class="solution" markdown="1">
<summary>Ako to urobiť na písomke</summary>

- Body si nakreslite na štvorčekový papier v mierke 1 cm = 1 jednotka.
- Kostru obtiahnite jednou farbou a ku každej hrane napíšte dĺžku (Pytagoras).
- Pri vybranom vrchole odhadnite uhol (uhlomer alebo kosínusová veta); napíšte, že je menší ako $120^\circ$.
- Rovnostranné trojuholníky zostrojte kružidlom: polomer = dĺžka strany, kružnice zo oboch koncov sa pretnú v novom vrchole. Kreslite ich inou farbou, spojnice prerušovane.
- Dĺžku $|CC'|$ odmerajte pravítkom a skontrolujte vzorcom $L = \sqrt{(a^2+b^2+c^2)/2 + 2\sqrt3 S}$.
- Výsledok napíšte vetou: „Kostra má dĺžku …, po 1. iterácii má Steinerova sieť dĺžku …, úspora …“

</details>

## Trenažér

<div class="tgw trainer">
<h3>✎ Trenažér: kostra a 1. iterácia Steinerovej siete</h3>
<p class="hint">Štyri náhodné body. Riešenie ukáže celú konštrukciu krok po kroku.</p>
<div class="gen" id="genSteiner"></div>
</div>
