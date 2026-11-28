## Prečo racionálne funkcie / Почему рациональные функции

Racionálna funkcia je podiel dvoch polynómov
$$R(x) = \frac{P(x)}{Q(x)}, \qquad P, Q \in \mathbb{R}[x],\ Q \ne 0.$$
Na rozdiel od všeobecných integrálov tu existuje **algoritmus, ktorý vždy skončí** a výsledok je vždy zložený len
z polynómov, logaritmov a funkcie $\operatorname{arctg}$. Hlavná myšlienka: zložitý zlomok rozložíme na súčet
jednoduchých zlomkov, ktoré už vieme integrovať.

<div class="tip" markdown="1">
**RU:** алгоритм из 4 шагов: **деление → разложение знаменателя → простейшие дроби → интегрирование**.
Это ровно первая задача písomky (8 баллов) — её нужно уметь решать «на автомате».
</div>

**Algoritmus:**

1. Ak $\deg P \ge \deg Q$ (*nevlastná* racionálna funkcia), vykonáme **delenie polynómov**: $P = SQ + T$,
   $\deg T < \deg Q$, teda $\frac PQ = S + \frac TQ$. Polynóm $S$ integrujeme priamo.
2. **Menovateľ rozložíme** nad $\mathbb{R}$ na lineárne faktory $(x-a)^m$ a ireducibilné kvadratické faktory
   $(x^2+px+q)^n$ s $p^2 - 4q < 0$.
3. *Rýdzo* racionálnu časť $\frac TQ$ **rozložíme na parciálne zlomky**.
4. Každý zlomok **integrujeme** základným vzorcom.

## Krok 1: delenie polynómov / Деление многочленов

$$\int\frac{x^3+2x^2+3}{x^2+1}\,dx.$$
Stupeň čitateľa 3 je väčší ako 2, preto delíme: $x^3 + 2x^2 + 3 = (x+2)(x^2+1) + (-x+1)$, teda
$$\frac{x^3+2x^2+3}{x^2+1} = x + 2 + \frac{-x+1}{x^2+1} = x + 2 - \frac12\cdot\frac{2x}{x^2+1} + \frac{1}{x^2+1},$$
$$\int\frac{x^3+2x^2+3}{x^2+1}\,dx = \frac{x^2}{2} + 2x - \frac12\ln(x^2+1) + \operatorname{arctg} x + C.$$

> Delenie robíme ako s číslami „pod sebou": vydelíme najvyššie členy, vynásobíme, odčítame, opakujeme, kým stupeň
> zvyšku neklesne pod stupeň deliteľa. Kontrola: $S\cdot Q + T$ musí dať $P$.

<details class="solution" markdown="1">
<summary>Ukážka delenia „pod sebou" (skupina B z písomky) / Деление столбиком</summary>

$(x^3 - 2x^2 - 5x) : (x^2 - 2x - 8)$:

- $x^3 : x^2 = x$; $\;x\cdot(x^2-2x-8) = x^3 - 2x^2 - 8x$;
- odčítame: $(x^3 - 2x^2 - 5x) - (x^3 - 2x^2 - 8x) = 3x$ — stupeň 1 < 2, koniec.

Teda $\dfrac{x^3-2x^2-5x}{x^2-2x-8} = x + \dfrac{3x}{x^2-2x-8}$.

</details>

## Krok 2: rozklad menovateľa / Разложение знаменателя

Každý reálny polynóm sa dá rozložiť na súčin lineárnych faktorov $(x-a)^m$ a ireducibilných kvadratických
$(x^2+px+q)^n$. Napríklad $x^5 - 2x^4 + 5x^3 - 8x^2 + 4x = x(x-1)^2(x^2+4)$.

**Ako hľadať korene:**

- vyberte $x$ pred zátvorku: $x^3 + 4x = x(x^2+4)$;
- kvadratický trojčlen: diskriminant $D = p^2 - 4q$ ($D > 0$ dva rôzne korene, $D = 0$ dvojnásobný koreň, $D < 0$ ireducibilný);
- kubický polynóm s celými koeficientmi: skúšajte **delitele absolútneho člena** ($\pm1, \pm2, \dots$), potom vydeľte $(x - a)$
  (Hornerova schéma);
- zoskupovanie: $x^3 + 2x^2 - x - 2 = x^2(x+2) - (x+2) = (x+2)(x-1)(x+1)$.

::: quiz
Ako sa rozloží $x^3 - 2x^2 + x$?
- [x] $x(x-1)^2$
- [ ] $x(x-1)(x+1)$
- [ ] $x(x^2+1)$
> $x^3 - 2x^2 + x = x(x^2 - 2x + 1) = x(x-1)^2$ — opakovaný faktor (skupina D písomky).
:::

## Krok 3: parciálne zlomky / Простейшие дроби

Každému faktoru menovateľa priradíme **všetky** potrebné členy:

| faktor v menovateli | členy rozkladu |
|---|---|
| $(x-a)$ | $\dfrac{A}{x-a}$ |
| $(x-a)^m$ | $\dfrac{A_1}{x-a} + \dfrac{A_2}{(x-a)^2} + \dots + \dfrac{A_m}{(x-a)^m}$ |
| $x^2+px+q$, $D<0$ | $\dfrac{Bx+C}{x^2+px+q}$ |
| $(x^2+px+q)^n$ | $\dfrac{B_1x+C_1}{x^2+px+q} + \dots + \dfrac{B_nx+C_n}{(x^2+px+q)^n}$ |

> **Dve časté chyby:** pri násobnom faktore nesmieme vynechať medzistupne ($\frac{A}{x} + \frac{B}{x^2}$, nie len $\frac{B}{x^2}$);
> nad kvadratickým faktorom musí byť **lineárny** čitateľ $Bx + C$, nie len konštanta.

Príklad tvaru: $\dfrac{2x^4+1}{x(x-2)^3(x^2+1)^2} = \dfrac Ax + \dfrac{B}{x-2} + \dfrac{C}{(x-2)^2} + \dfrac{D}{(x-2)^3} + \dfrac{Ex+F}{x^2+1} + \dfrac{Gx+H}{(x^2+1)^2}.$
**Kontrola:** počet neznámych = stupeň menovateľa ($1 + 3 + 4 = 8$).

::: drill d11-tvar-rozkladu

### Ako nájsť koeficienty / Как найти коэффициенты

Rozklad vynásobíme spoločným menovateľom — dostaneme **polynomiálnu identitu**, ktorá platí pre všetky $x$. Potom:

- **dosadíme korene lineárnych faktorov** — väčšina členov vypadne a koeficient vyjde hneď;
- **porovnáme koeficienty** pri rovnakých mocninách $x$ (dva polynómy sú rovnaké práve vtedy, keď majú rovnaké koeficienty);
- oba postupy kombinujeme: najprv korene, zvyšok porovnaním (najčastejšie pri $x^{\text{max}}$ a pri $x^0$).

$$\frac{5x+1}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2} \;\Longrightarrow\; 5x+1 = A(x+2) + B(x-1).$$
$x = 1$: $6 = 3A$, $A = 2$. $\;x = -2$: $-9 = -3B$, $B = 3$. Porovnaním: $A + B = 5$, $2A - B = 1$ — to isté.

::: drill d11-koeficienty

**Opakovaný faktor:** $\dfrac{3x+5}{x(x-1)^2} = \dfrac Ax + \dfrac{B}{x-1} + \dfrac{C}{(x-1)^2}$, teda
$3x + 5 = A(x-1)^2 + Bx(x-1) + Cx$. $\;x = 0$: $A = 5$; $\;x = 1$: $C = 8$; pri $x^2$: $0 = A + B$, $B = -5$.
$$\int\frac{3x+5}{x(x-1)^2}\,dx = 5\ln|x| - 5\ln|x-1| - \frac{8}{x-1} + C.$$

## Krok 4: integrácia elementárnych zlomkov / Интегрирование простейших дробей

**Typ I:** $\displaystyle\int\frac{A}{x-a}\,dx = A\ln|x-a| + C$. Pozor na koeficient pri $x$:
$\displaystyle\int\frac{3}{2-5x}dx = -\frac35\ln|2-5x| + C$ (derivácia $2 - 5x$ je $-5$).

**Typ II** ($m \ge 2$): $\displaystyle\int\frac{A}{(x-a)^m}dx = A\frac{(x-a)^{1-m}}{1-m} + C$, napr.
$\displaystyle\int\frac{8}{(2x+3)^4}dx = 4\int t^{-4}dt = -\frac{4}{3(2x+3)^3} + C$ ($t = 2x+3$).

::: drill d11-typ-i-ii

**Typ III** — kvadratický ireducibilný menovateľ. Dva triky:

1. **čitateľ rozdelíme podľa derivácie menovateľa**: pre $D(x) = x^2+px+q$ je $D'(x) = 2x + p$ a
$$\frac{ax+b}{x^2+px+q} = \frac a2\cdot\frac{2x+p}{x^2+px+q} + \left(b - \frac{ap}{2}\right)\frac{1}{x^2+px+q};$$
   prvá časť je $\frac{f'}{f}$ → $\frac a2\ln(x^2+px+q)$ (bez absolútnej hodnoty, lebo $D(x) > 0$);
2. **doplníme na štvorec**: $x^2 + px + q = \left(x + \frac p2\right)^2 + w^2$, $w^2 = q - \frac{p^2}{4} > 0$, a
$$\int\frac{dx}{(x+\frac p2)^2 + w^2} = \frac1w\operatorname{arctg}\frac{x + \frac p2}{w} + C.$$

::: drill d11-doplnenie

<details class="solution" markdown="1">
<summary>Riešený príklad: $\int\frac{3x-1}{x^2+4x+10}\,dx$ / Разбор</summary>

Derivácia menovateľa je $2x + 4$ a $3x - 1 = \frac32(2x+4) - 7$. Preto
$$\int\frac{3x-1}{x^2+4x+10}dx = \frac32\int\frac{2x+4}{x^2+4x+10}dx - 7\int\frac{dx}{(x+2)^2+6}.$$
Prvý integrál je $\ln(x^2+4x+10)$, druhý $\frac{1}{\sqrt6}\operatorname{arctg}\frac{x+2}{\sqrt6}$. Spolu
$$\frac32\ln(x^2+4x+10) - \frac{7}{\sqrt6}\operatorname{arctg}\frac{x+2}{\sqrt6} + C.$$

</details>

::: quiz
Koľko je $\int\frac{dx}{x^2+4}$?
- [ ] $\operatorname{arctg}\frac x2 + C$
- [x] $\frac12\operatorname{arctg}\frac x2 + C$
- [ ] $\frac12\ln(x^2+4) + C$
> $\int\frac{dx}{a^2+x^2} = \frac1a\operatorname{arctg}\frac xa$, tu $a = 2$. Na faktor $\frac1a$ sa na písomkách zabúda najčastejšie.
:::

## Kompletný príklad / Полный пример

<details class="solution" markdown="1">
<summary>$\int\frac{4x^3-14x^2+28x-7}{(x-2)^2(x^2-2x+5)}\,dx$ — všetky typy naraz</summary>

**Tvar:** $\dfrac{A}{x-2} + \dfrac{B}{(x-2)^2} + \dfrac{Cx+D}{x^2-2x+5}$ ($x^2 - 2x + 5$ má $D = 4 - 20 < 0$).

**Koeficienty:** po vynásobení
$4x^3 - 14x^2 + 28x - 7 = A(x-2)(x^2-2x+5) + B(x^2-2x+5) + (Cx+D)(x-2)^2$.
Dosadenie $x = 2$: $32 - 56 + 56 - 7 = 25 = 5B$, $B = 5$. Porovnaním pri $x^3$, $x^0$ a ďalšom dosadení:
$A = 2$, $C = 2$, $D = -3$.

**Integrácia:** $2x - 3 = (2x - 2) - 1$, $x^2 - 2x + 5 = (x-1)^2 + 4$:
$$I = 2\ln|x-2| - \frac{5}{x-2} + \ln(x^2-2x+5) - \frac12\operatorname{arctg}\frac{x-1}{2} + C.$$
Výsledok platí na $(-\infty, 2)$ a $(2, \infty)$ osobitne.

</details>

<details class="solution" markdown="1">
<summary>$\int\frac{x^4+2x^3+3x^2+4x+5}{x^2+x}\,dx$ — najprv delenie</summary>

Delenie: $\dfrac{x^4+2x^3+3x^2+4x+5}{x^2+x} = x^2 + x + 2 + \dfrac{2x+5}{x(x+1)}$.
Rozklad $\dfrac{2x+5}{x(x+1)} = \dfrac5x - \dfrac{3}{x+1}$ (dosadenie $x = 0$ a $x = -1$).
$$\int = \frac{x^3}{3} + \frac{x^2}{2} + 2x + 5\ln|x| - 3\ln|x+1| + C.$$

</details>

## Substitúcia vedúca na racionálnu funkciu / Замена, приводящая к рациональной функции

Racionálny integrál často vznikne až po substitúcii (cvičenie 9–10, i):
$$\int\frac{\cos x}{\sin^2 x + 5\sin x - 6}\,dx \overset{t = \sin x}{=} \int\frac{dt}{t^2+5t-6} = \int\frac{dt}{(t-1)(t+6)} = \frac17\ln\left|\frac{t-1}{t+6}\right| + C
= \frac17\ln\left|\frac{\sin x - 1}{\sin x + 6}\right| + C.$$

<div class="tip" markdown="1">
**RU — чек-лист задачи 1 písomky:**
1) степень числителя ≥ степени знаменателя? → делить; 2) разложить знаменатель (вынести $x$, дискриминант, подбор корней);
3) записать вид разложения (кратные множители — все степени, над квадратичным — $Bx+C$);
4) коэффициенты: подставить корни, остальное сравнением; 5) проинтегрировать: $\ln|x-a|$, $-\frac{A}{(m-1)(x-a)^{m-1}}$,
$\ln$ + $\operatorname{arctg}$; 6) проверка: при $x\to$ большом знаки и коэффициенты сходятся? продифференцировать.
</div>
