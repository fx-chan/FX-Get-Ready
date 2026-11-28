## Postupnosť ako funkcia / Последовательность как функция

**Číselná postupnosť** je funkcia $a: \mathbb{N} \to \mathbb{R}$, $n \mapsto a_n$. Zapisujeme $\{a_n\}_{n=1}^\infty$
alebo $(a_1, a_2, a_3, \dots)$. Definičným oborom sú prirodzené čísla — graf postupnosti sú izolované body.

- **explicitný predpis** dá ľubovoľný člen priamo: $a_n = \frac{n}{n+1}$ → $\frac12, \frac23, \frac34, \dots$;
- **rekurentný predpis** obsahuje počiatočné hodnoty a pravidlo: $a_1 = 1$, $a_{n+1} = 2a_n + 1$ → $1, 3, 7, 15, \dots$
  (tu $a_n = 2^n - 1$); Fibonacci $F_{n+2} = F_{n+1} + F_n$.

::: drill d15-cleny

## Ohraničenosť a monotónnosť / Ограниченность и монотонность

Postupnosť $\{a_n\}$ je

- **zhora ohraničená**, ak existuje $K$ s $a_n \le K$ pre všetky $n$; **zdola ohraničená**, ak $a_n \ge k$;
- **ohraničená**, ak je oboje — t. j. $|a_n| \le M$: postupnosť zostáva v pevnom páse.

Príklady: $\frac1n$ je ohraničená ($0 < a_n \le 1$); $n^2$ je zdola, ale nie zhora ohraničená; $(-1)^n n$ nie je ohraničená
ani zhora ani zdola. Najmenšie horné ohraničenie je **supremum**, najväčšie dolné **infimum** (pri $\frac1n$: $\sup = 1$
sa dosiahne, $\inf = 0$ nie).

| vlastnosť | podmienka pre všetky $n$ |
|---|---|
| rastúca | $a_{n+1} > a_n$ |
| neklesajúca | $a_{n+1} \ge a_n$ |
| klesajúca | $a_{n+1} < a_n$ |
| nerastúca | $a_{n+1} \le a_n$ |

**Ako to zistiť:** znamienko rozdielu $a_{n+1} - a_n$, alebo pri kladných členoch porovnanie **podielu** $\frac{a_{n+1}}{a_n}$ s 1.

$$a_n = \frac{n}{n+1}: \quad a_{n+1} - a_n = \frac{n+1}{n+2} - \frac{n}{n+1} = \frac{(n+1)^2 - n(n+2)}{(n+1)(n+2)} = \frac{1}{(n+1)(n+2)} > 0$$
→ rastúca, a $0 < a_n < 1$ → ohraničená.

$$a_n = \frac{2^n}{n!}: \quad \frac{a_{n+1}}{a_n} = \frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n} = \frac{2}{n+1} \le 1 \text{ pre } n \ge 1$$
→ $a_1 = a_2 = 2$, od $n = 2$ ostro klesá. Podiel je výhodný pri faktoriáloch a mocninách.

::: drill d15-vlastnosti

## Aritmetická a geometrická postupnosť / Арифметическая и геометрическая прогрессии

| | aritmetická | geometrická |
|---|---|---|
| pravidlo | $a_{n+1} = a_n + d$ | $a_{n+1} = q\,a_n$ |
| $n$-tý člen | $a_n = a_1 + (n-1)d$ | $a_n = a_1q^{n-1}$ |
| súčet $n$ členov | $s_n = \dfrac n2(a_1 + a_n)$ | $s_n = a_1\dfrac{1-q^n}{1-q}$ ($q \ne 1$) |

Odvodenie aritmetického súčtu (Gauss): sčítame $s_n$ s tým istým súčtom napísaným odzadu — každá dvojica dá $a_1 + a_n$.
Geometrický: $s_n - qs_n = a_1 - a_1q^n$.

**Zložené úročenie** je geometrická postupnosť: vklad 1000 € pri 4 % ročne má po 10 rokoch hodnotu $1000\cdot1{,}04^{10} \approx 1480{,}24$ €.

## Limita postupnosti / Предел последовательности

**Definícia.** Postupnosť $\{a_n\}$ **konverguje** k $L \in \mathbb{R}$ ($\lim a_n = L$, $a_n \to L$), ak
$$\forall\varepsilon > 0\ \exists N \in \mathbb{N}\ \forall n \ge N:\ |a_n - L| < \varepsilon.$$
Slovami: nech je pás $(L - \varepsilon, L + \varepsilon)$ akokoľvek úzky, od istého indexu v ňom ležia **všetky** členy.
Postupnosť, ktorá nekonverguje, **diverguje** (napr. k $\pm\infty$, alebo osciluje ako $(-1)^n$).

<div class="tip" markdown="1">
**RU:** «для любого ε найдётся номер N, начиная с которого все члены попадают в ε-окрестность L».
Чем меньше ε, тем больше обычно N.
</div>

<details class="solution" markdown="1">
<summary>Dôkaz z definície: $\frac1n \to 0$</summary>

Nech $\varepsilon > 0$. Chceme $\left|\frac1n - 0\right| = \frac1n < \varepsilon$, t. j. $n > \frac1\varepsilon$.
Stačí zvoliť $N > \frac1\varepsilon$ (Archimedova vlastnosť). Pre $\varepsilon = 0{,}01$ je najmenšie vhodné $N = 101$.

</details>

**Vlastnosti:** konvergentná postupnosť má **jedinú** limitu a je **ohraničená** (opak neplatí: $(-1)^n$ je ohraničená, ale diverguje).

**Aritmetika limít** (pri konečných limitách $a_n \to a$, $b_n \to b$):
$a_n \pm b_n \to a \pm b$, $\;c\,a_n \to ca$, $\;a_nb_n \to ab$, $\;\frac{a_n}{b_n} \to \frac ab$ (ak $b \ne 0$).

**Veta o zovretí:** ak $b_n \le a_n \le c_n$ (od istého $n$) a $b_n, c_n \to L$, potom $a_n \to L$.
Napr. $-\frac1n \le \frac{\sin n}{n} \le \frac1n$ ⇒ $\frac{\sin n}{n} \to 0$.

**Veta o monotónnej konvergencii:** každá neklesajúca zhora ohraničená (a každá nerastúca zdola ohraničená) postupnosť
**konverguje**. Toto je hlavný nástroj pri rekurentných postupnostiach: dokážeme monotónnosť a ohraničenosť,
potom v rovnici $a_{n+1} = g(a_n)$ prejdeme k limite $L = g(L)$.

<details class="solution" markdown="1">
<summary>Príklad: $a_1 = \sqrt2$, $a_{n+1} = \sqrt{2 + a_n}$</summary>

Indukciou $a_n < 2$ (ak $a_n < 2$, potom $a_{n+1} < \sqrt4 = 2$) a $a_{n+1} > a_n$ (lebo $2 + a_n > a_n^2$ pre $0 < a_n < 2$).
Postupnosť je rastúca a ohraničená, teda konverguje. Limita spĺňa $L = \sqrt{2 + L}$, $L^2 - L - 2 = 0$, $L = 2$ ($L = -1$ vylúčime, členy sú kladné).

</details>

## Výpočet limít — techniky / Техники вычисления пределов

| typ | technika | príklad |
|---|---|---|
| podiel polynómov | deliť najvyššou mocninou $n$ | $\frac{3n^2-n+1}{2n^2+5} \to \frac32$ |
| rozdiel odmocnín ($\infty - \infty$) | rozšíriť „združeným" výrazom | $\sqrt{n^2+n} - n = \frac{n}{\sqrt{n^2+n}+n} \to \frac12$ |
| exponenciály | vybrať najrýchlejšiu | $\frac{2^n+3^n}{3^n} = \left(\frac23\right)^n + 1 \to 1$ |
| $1^\infty$ | $\left(1 + \frac an\right)^n \to e^a$ | $\left(\frac{n}{n+1}\right)^n = \left(1 - \frac{1}{n+1}\right)^n \to e^{-1}$ |
| ohraničená × nulová | veta o zovretí | $\frac{\sin n}{n} \to 0$ |

**Dôležité limity:** $q^n \to 0$ pre $|q| < 1$; $\sqrt[n]{a} \to 1$ ($a > 0$); $\sqrt[n]{n} \to 1$; $\frac{n^k}{a^n} \to 0$ ($a > 1$);
$\frac{a^n}{n!} \to 0$; $\left(1 + \frac1n\right)^n \to e$. Rýchlosť rastu: $\ln n \ll n^k \ll a^n \ll n! \ll n^n$.

::: drill d15-limity

::: quiz
Ktoré tvrdenie je pravdivé?
- [ ] každá ohraničená postupnosť konverguje
- [x] každá konvergentná postupnosť je ohraničená
- [ ] každá monotónna postupnosť konverguje
> $(-1)^n$ je ohraničená, ale diverguje; $n$ je monotónna, ale neohraničená. Monotónna **a** ohraničená už konverguje.
:::

<div class="tip" markdown="1">
**RU:** последовательности нужны для рядов (урок 16): сумма ряда — это предел последовательности частичных сумм,
а признаки сходимости опираются на пределы $\frac{a_{n+1}}{a_n}$ и $\sqrt[n]{a_n}$.
</div>
