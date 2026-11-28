## Čo bude na písomke

**Druhý priebežný test z MA 1** má 4 skupiny (A, B, C, D) a v každej **tri neurčité integrály**, spolu 20 bodov:

| príklad | body | typ | lekcia |
|---|---|---|---|
| 1 | 8 | **racionálna funkcia** — delenie, rozklad menovateľa, parciálne zlomky, $\ln$ a $\operatorname{arctg}$ | 11 |
| 2 | 5–6 | **per partes** — $\ln(\dots)$, $\operatorname{arctg}$, polynóm × $\cos$ | 10 |
| 3 | 6–7 | **substitúcia** — odmocniny $\sqrt[k]{x}$ alebo $\arcsin$/$\operatorname{arctg}$ s deriváciou v integrande | 10, 12 |

<div class="tip" markdown="1">
**Tri integrály:** (1) racionálna funkcia — 8 bodov, (2) per partes — 5–6 bodov, (3) substitúcia s odmocninami — 6–7 bodov.
Body sa dávajú za **postup**: rozklad, sústavu pre koeficienty, voľbu $u$, $v'$ aj substitúciu píšte explicitne.
Výsledok vždy overte derivovaním (na koncept).
</div>

**Ako sa pripraviť (poradie):**

1. Prejdite si túto lekciu: šablóny pre tri typy a riešenia skupín A–D (najprv riešte sami, až potom rozbaľte).
2. Vyriešte úlohy **Skupina A–D** vpravo — odpoveď sa kontroluje automaticky (stačí výsledok, akýkoľvek tvar líšiaci sa o konštantu).
3. Tréningy 1–3 precvičia každý typ zvlášť (8–9 integrálov).
4. Cvičné písomky **E** a **F** riešte na čas: 45 minút, papier, bez poznámok.
5. Na záver napíšte **kontrolnú prácu** (dole na stránke): 45 minút, čas beží na serveri, výsledok a riešenie uvidíte až po odovzdaní.

::: drill d20-plan

## Typ 1: racionálna funkcia (8 b)

**Šablóna:**

1. $\deg P \ge \deg Q$? → **deliť** (skupina B).
2. **Rozložiť menovateľ:** vybrať $x$ ($x^3 + 4x = x(x^2+4)$), zoskupiť ($x^3 + 2x^2 - x - 2 = (x+2)(x+1)(x-1)$),
   rozpoznať štvorec ($x^2 - 2x + 1 = (x-1)^2$), diskriminant.
3. **Tvar rozkladu** — opakovaný faktor dáva všetky mocniny, nad $x^2 + a^2$ je $Bx + C$.
4. **Koeficienty:** dosadiť korene; zvyšok porovnaním pri $x^2$ (alebo $x^0$).
5. **Integrovať:** $\frac{A}{x-a} \to A\ln|x-a|$, $\;\frac{C}{(x-a)^2} \to -\frac{C}{x-a}$, $\;\frac{Bx}{x^2+a^2} \to \frac B2\ln(x^2+a^2)$,
   $\;\frac{C}{x^2+a^2} \to \frac Ca\operatorname{arctg}\frac xa$.
6. **Skúška** (aspoň v hlave): súčet zlomkov dá pôvodný čitateľ?

::: drill d20-rozklad

<details class="solution" markdown="1">
<summary>Skupina A, príklad 1: $\int\frac{3x^2-x+4}{x^3+4x}\,dx$</summary>

Menovateľ $x^3 + 4x = x(x^2+4)$, $x^2 + 4$ je ireducibilný. Rozklad:
$$\frac{3x^2-x+4}{x(x^2+4)} = \frac Ax + \frac{Bx+C}{x^2+4} \;\Rightarrow\; 3x^2 - x + 4 = A(x^2+4) + x(Bx+C) = (A+B)x^2 + Cx + 4A.$$
Porovnanie: $4A = 4$, $C = -1$, $A + B = 3$ ⇒ $A = 1$, $B = 2$, $C = -1$.
$$\int\left(\frac1x + \frac{2x}{x^2+4} - \frac{1}{x^2+4}\right)dx = \ln|x| + \ln(x^2+4) - \frac12\operatorname{arctg}\frac x2 + C.$$

</details>

<details class="solution" markdown="1">
<summary>Skupina B, príklad 1: $\int\frac{x^3-2x^2-5x}{x^2-2x-8}\,dx$</summary>

**Delenie** (stupeň 3 ≥ 2): $x^3 - 2x^2 - 5x = x(x^2 - 2x - 8) + 3x$, teda integrand je $x + \dfrac{3x}{x^2-2x-8}$.

**Rozklad:** $x^2 - 2x - 8 = (x-4)(x+2)$; $\;3x = A(x+2) + B(x-4)$. $x = 4$: $12 = 6A$, $A = 2$; $\;x = -2$: $-6 = -6B$, $B = 1$.
$$\int\left(x + \frac{2}{x-4} + \frac{1}{x+2}\right)dx = \frac{x^2}{2} + 2\ln|x-4| + \ln|x+2| + C.$$

</details>

<details class="solution" markdown="1">
<summary>Skupina C, príklad 1: $\int\frac{-8x-10}{x^3+2x^2-x-2}\,dx$</summary>

Vytkneme $-2$: $\;-8x - 10 = -2(4x + 5)$. Menovateľ zoskupením: $x^2(x+2) - (x+2) = (x+2)(x-1)(x+1)$.
$$\frac{4x+5}{(x+2)(x+1)(x-1)} = \frac{A}{x+2} + \frac{B}{x+1} + \frac{C}{x-1},$$
$$4x + 5 = A(x+1)(x-1) + B(x+2)(x-1) + C(x+2)(x+1).$$
$x = -2$: $-3 = 3A$, $A = -1$; $\;x = -1$: $1 = -2B$, $B = -\frac12$; $\;x = 1$: $9 = 6C$, $C = \frac32$.
$$-2\left(-\ln|x+2| - \frac12\ln|x+1| + \frac32\ln|x-1|\right) = 2\ln|x+2| + \ln|x+1| - 3\ln|x-1| + C.$$
**Pozor:** nezabudnite vynásobiť **všetky** členy vytknutým $-2$.

</details>

<details class="solution" markdown="1">
<summary>Skupina D, príklad 1: $\int\frac{3x^2-5x+1}{x^3-2x^2+x}\,dx$</summary>

$x^3 - 2x^2 + x = x(x-1)^2$ — **opakovaný** faktor:
$$\frac{3x^2-5x+1}{x(x-1)^2} = \frac Ax + \frac{B}{x-1} + \frac{C}{(x-1)^2},\quad 3x^2 - 5x + 1 = A(x-1)^2 + Bx(x-1) + Cx.$$
$x = 0$: $A = 1$; $\;x = 1$: $C = -1$; pri $x^2$: $A + B = 3$, $B = 2$.
$$\int\left(\frac1x + \frac{2}{x-1} - \frac{1}{(x-1)^2}\right)dx = \ln|x| + 2\ln|x-1| + \frac{1}{x-1} + C.$$

</details>

## Typ 2: per partes (5–6 b)

**Šablóna:** $\int u v' = uv - \int u'v$; zapíšte voľbu do „tabuľky" $\left|\begin{matrix}u & u'\\ v' & v\end{matrix}\right|$.

- $\ln(\dots)$, $\operatorname{arctg}$, $\arcsin$ → $u$ = táto funkcia, $v'$ = polynóm alebo **1**;
- polynóm × $\cos$/$\sin$/$e^{ax}$ → $u$ = polynóm;
- zvyšný integrál býva racionálny: $\frac{x^2}{x^2+1} = 1 - \frac{1}{x^2+1}$ („pridaj a uber").

<details class="solution" markdown="1">
<summary>Skupina A, príklad 2: $\int\ln(x^2+1)\,dx$</summary>

$$\left|\begin{matrix}u = \ln(x^2+1) & u' = \frac{2x}{x^2+1}\\ v' = 1 & v = x\end{matrix}\right| \Rightarrow
x\ln(x^2+1) - \int\frac{2x^2}{x^2+1}dx = x\ln(x^2+1) - \int\left(2 - \frac{2}{x^2+1}\right)dx$$
$$= x\ln(x^2+1) - 2x + 2\operatorname{arctg} x + C.$$

</details>

<details class="solution" markdown="1">
<summary>Skupina B, príklad 2: $\int x\operatorname{arctg} x\,dx$</summary>

$$\left|\begin{matrix}u = \operatorname{arctg} x & u' = \frac{1}{1+x^2}\\ v' = x & v = \frac{x^2}{2}\end{matrix}\right| \Rightarrow
\frac{x^2}{2}\operatorname{arctg} x - \frac12\int\frac{x^2}{1+x^2}dx = \frac{x^2}{2}\operatorname{arctg} x - \frac12\left(x - \operatorname{arctg} x\right) + C$$
$$= \frac{x^2+1}{2}\operatorname{arctg} x - \frac x2 + C.$$

</details>

<details class="solution" markdown="1">
<summary>Skupina C, príklad 2: $\int x\ln(x^2)\,dx$</summary>

$$\left|\begin{matrix}u = \ln(x^2) & u' = \frac{2x}{x^2} = \frac2x\\ v' = x & v = \frac{x^2}{2}\end{matrix}\right| \Rightarrow
\frac{x^2}{2}\ln(x^2) - \int x\,dx = \frac{x^2}{2}\ln(x^2) - \frac{x^2}{2} + C.$$
(Pre $x > 0$ to isté ako $x^2\ln x - \frac{x^2}{2}$.)

</details>

<details class="solution" markdown="1">
<summary>Skupina D, príklad 2: $\int(2x+1)\cos(3x)\,dx$</summary>

$$\left|\begin{matrix}u = 2x+1 & u' = 2\\ v' = \cos 3x & v = \frac{\sin 3x}{3}\end{matrix}\right| \Rightarrow
\frac{(2x+1)\sin 3x}{3} - \frac23\int\sin 3x\,dx = \frac{(2x+1)\sin 3x}{3} + \frac{2\cos 3x}{9} + C.$$
Pozor na $\int\sin 3x\,dx = -\frac{\cos 3x}{3}$ — dve znamienka mínus dajú plus.

</details>

## Typ 3: substitúcia (6–7 b)

**Šablóna A — odmocniny z $x$:** ak sa vyskytujú $\sqrt[m]{x}$ a $\sqrt[n]{x}$, položíme $t = \sqrt[k]{x}$, $k = \mathrm{NSN}(m, n)$:
$x = t^k$, $dx = kt^{k-1}dt$. V úlohách z písomky sa potom všetko pokráti na tabuľkový integrál:
$$\int\frac{dt}{\sqrt{1-t^2}} = \arcsin t, \qquad \int\frac{dt}{a^2+t^2} = \frac1a\operatorname{arctg}\frac ta.$$

**Šablóna B — funkcia a jej derivácia:** $\frac{1}{\sqrt{1-x^2}}$ je derivácia $\arcsin x$, $\frac{1}{1+x^2}$ derivácia
$\operatorname{arctg} x$, $\frac1x$ derivácia $\ln x$ → $t$ = tá funkcia. Ak je v čitateli súčet, **rozdeľte integrál** a každú časť riešte zvlášť.

Substitúciu zapíšte do rámčeka: $\left|\begin{matrix}t = \sqrt[6]{x}\\ x = t^6\\ dx = 6t^5\,dt\end{matrix}\right|$.

<details class="solution" markdown="1">
<summary>Skupina A, príklad 3: $\int\frac{\sqrt[6]{x}}{x\sqrt{1-\sqrt[3]{x}}}\,dx$</summary>

$t = \sqrt[6]{x}$: $x = t^6$, $dx = 6t^5dt$, $\sqrt[3]{x} = t^2$:
$$\int\frac{t\cdot 6t^5}{t^6\sqrt{1-t^2}}dt = 6\int\frac{dt}{\sqrt{1-t^2}} = 6\arcsin t + C = 6\arcsin\sqrt[6]{x} + C.$$

</details>

<details class="solution" markdown="1">
<summary>Skupina B, príklad 3: $\int\frac{\arcsin^2(x) - 2x}{\sqrt{1-x^2}}\,dx$</summary>

Rozdelíme: $\displaystyle\int\frac{\arcsin^2 x}{\sqrt{1-x^2}}dx - \int\frac{2x}{\sqrt{1-x^2}}dx$.

- prvý: $t = \arcsin x$, $dt = \frac{dx}{\sqrt{1-x^2}}$ → $\int t^2dt = \frac{t^3}{3} = \frac{\arcsin^3 x}{3}$;
- druhý: $s = 1 - x^2$, $ds = -2x\,dx$ → $\int\frac{-ds}{\sqrt s}$, teda $-\int\frac{2x}{\sqrt{1-x^2}}dx = +\int s^{-1/2}ds = 2\sqrt{1-x^2}$.

$$\frac{\arcsin^3 x}{3} + 2\sqrt{1-x^2} + C.$$
**Častá chyba:** $\int t^2dt = \frac{t^3}{3}$ — exponent sa **zvýši** na 3 (nie $\frac{\arcsin^2 x}{3}$).

</details>

<details class="solution" markdown="1">
<summary>Skupina C, príklad 3: $\int\frac{\sqrt[6]{x}}{x\left(1+\sqrt[3]{x}\right)}\,dx$</summary>

$t = \sqrt[6]{x}$, $x = t^6$, $dx = 6t^5dt$, $\sqrt[3]{x} = t^2$:
$$\int\frac{t\cdot 6t^5}{t^6(1+t^2)}dt = 6\int\frac{dt}{1+t^2} = 6\operatorname{arctg}\sqrt[6]{x} + C.$$

</details>

<details class="solution" markdown="1">
<summary>Skupina D, príklad 3: $\int\frac{\sqrt[4]{x}}{x\left(4+\sqrt{x}\right)}\,dx$</summary>

$t = \sqrt[4]{x}$, $x = t^4$, $dx = 4t^3dt$, $\sqrt x = t^2$:
$$\int\frac{t\cdot 4t^3}{t^4(4+t^2)}dt = 4\int\frac{dt}{4+t^2} = 4\cdot\frac12\operatorname{arctg}\frac t2 = 2\operatorname{arctg}\frac{\sqrt[4]{x}}{2} + C.$$

</details>

::: quiz
Po substitúcii $t = \sqrt[4]{x}$ v $\int\frac{\sqrt[4]{x}}{x\sqrt{1-\sqrt{x}}}\,dx$ dostaneme
- [x] $4\int\frac{dt}{\sqrt{1-t^2}}$
- [ ] $4\int\frac{dt}{1+t^2}$
- [ ] $\int\frac{t^3\,dt}{\sqrt{1-t}}$
> $x = t^4$, $dx = 4t^3dt$, $\sqrt x = t^2$: $\frac{t\cdot4t^3}{t^4\sqrt{1-t^2}} = \frac{4}{\sqrt{1-t^2}}$. Výsledok $4\arcsin\sqrt[4]{x}$ (variant E).
:::

## Typické chyby

| chyba | ako sa jej vyhnúť |
|---|---|
| zabudnuté delenie pri $\deg P \ge \deg Q$ | vždy najprv porovnať stupne |
| pri opakovanom faktore chýba $\frac{A}{x-a}$ alebo $\frac{B}{(x-a)^2}$ | počet koeficientov = stupeň menovateľa |
| nad $x^2 + 4$ len konštanta $C$ | vždy $Bx + C$ |
| $\int\frac{dx}{x^2+4} = \operatorname{arctg}\frac x2$ (chýba $\frac12$) | $\frac1a\operatorname{arctg}\frac xa$ |
| vytknutá konštanta ($-2$) sa nevynásobí so všetkými členmi | zátvorka okolo celého výsledku |
| $\int t^2dt = \frac{t^2}{3}$ | exponent $+1$: $\frac{t^3}{3}$ |
| znamienko pri $\int\sin$ | $\int\sin ax = -\frac{\cos ax}{a}$ |
| výsledok ponechaný v $t$ | spätná substitúcia $t = \sqrt[6]{x}$ |
| chýba $+C$ alebo absolútna hodnota v $\ln|x-a|$ | posledný riadok vždy skontrolovať |

<div class="tip" markdown="1">
**Pred odovzdaním:** 1) každý integrál má $+C$; 2) všetky $\ln$ majú absolútnu hodnotu (okrem $\ln(x^2+a^2)$);
3) po substitúcii ste sa vrátili k $x$; 4) aspoň jeden výsledok ste zderivovali na koncepte;
5) v úlohe 1 je vidieť sústava pre koeficienty — body za ňu dostanete, aj keď na konci urobíte numerickú chybu.
</div>

## Výsledky cvičných písomiek

<details class="solution" markdown="1">
<summary>Variant E — výsledky (najprv riešte sami!)</summary>

1. $3\ln|x| - \frac12\ln(x^2+4) + \frac12\operatorname{arctg}\frac x2 + C$ (rozklad $A = 3$, $B = -1$, $C = 1$);
2. $\frac{x^3}{3}\operatorname{arctg} x - \frac{x^2}{6} + \frac16\ln(1+x^2) + C$ (delenie $\frac{x^3}{1+x^2} = x - \frac{x}{1+x^2}$);
3. $4\arcsin\sqrt[4]{x} + C$.

</details>

<details class="solution" markdown="1">
<summary>Variant F — výsledky</summary>

1. delenie: $x + \frac{-3x+1}{(x-1)(x+2)}$; výsledok $\frac{x^2}{2} - \frac23\ln|x-1| - \frac73\ln|x+2| + C$;
2. $\left(\frac34 - \frac x2\right)e^{2x} + C$ ($u = 1 - x$);
3. $t = \ln x$: $\int\frac{t^2+1}{t^2+4}dt = \int\left(1 - \frac{3}{t^2+4}\right)dt$, výsledok $\ln x - \frac32\operatorname{arctg}\frac{\ln x}{2} + C$.

</details>

## Kontrolná práca na čas

Na konci bloku sú **štyri varianty kontrolnej práce** v presnom formáte písomky: tri integrály, 8 + 6 + 6 = 20 bodov, **45 minút**.

- zadanie sa ukáže až po spustení, čas beží na serveri (obnovenie stránky ho nezastaví), po 45 minútach sa práca odovzdá sama;
- každý príklad má aj **medzikroky** (koeficienty rozkladu, voľba $u$ a $v'$, voľba substitúcie) — body príkladu sa delia
  medzi jeho časti, takže za správny rozklad dostanete body aj pri chybe v poslednom kroku, ako na skutočnej písomke;
- po odovzdaní uvidíte body za každý príklad a celé riešenie krok za krokom; variant môžete skúsiť znova.

Odporúčanie: variant 1 hneď po prejdení lekcie, variant 2 po tréningoch 1–3, varianty 3 a 4 deň pred písomkou.
