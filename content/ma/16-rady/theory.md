## Nekonečné súčty / Бесконечные суммы

Je $0{,}\overline{9}$ menšie ako 1? Desatinný rozvoj je nekonečný súčet: $0{,}999\ldots = \frac{9}{10} + \frac{9}{100} + \frac{9}{1000} + \dots$
Podobne Zenónov paradox: Achilles dá korytnačke náskok 9 m a beží 10× rýchlejšie. Kým dobehne na jej miesto, ona
postúpi o 0,9 m, potom o 0,09 m … Časy úsekov tvoria geometrický rad $1 + 0{,}1 + 0{,}01 + \dots = \frac{10}{9}$ s —
nekonečne veľa úsekov môže trvať **konečný** čas. Treba teda presne povedať, čo je súčet nekonečne veľa čísel.

## Rad a jeho súčet / Ряд и его сумма

Pre postupnosť $\{a_n\}$ symbol $\sum_{n=1}^\infty a_n$ nazývame **nekonečný rad**, $a_n$ je jeho $n$-tý člen.
**Čiastočné súčty** $s_k = a_1 + a_2 + \dots + a_k$ tvoria postupnosť $\{s_k\}$.

**Definícia.** Rad **konverguje**, ak existuje konečná limita $s = \lim\limits_{k\to\infty}s_k$; číslo $s$ je **súčet radu**.
Inak rad **diverguje** (k $\pm\infty$ alebo osciluje, napr. $1 - 1 + 1 - \dots$).

<div class="tip" markdown="1">
**RU:** сумма ряда = предел частичных сумм. Конечное число отбрасываемых/добавляемых членов не влияет на сходимость
(но меняет сумму).
</div>

**Teleskopický rad:** $\sum\frac{1}{n(n+1)}$. Parciálne zlomky $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$ dajú
$$s_k = \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \dots + \left(\tfrac1k - \tfrac{1}{k+1}\right) = 1 - \frac{1}{k+1} \to 1.$$

**Cauchyho kritérium:** rad konverguje práve vtedy, keď $\forall\varepsilon > 0\ \exists N$: $|a_{n+1} + \dots + a_{n+p}| < \varepsilon$ pre všetky $n \ge N$, $p \ge 1$.

## Nutná podmienka konvergencie / Необходимое условие

Ak rad konverguje, $s_k \to s$ aj $s_{k-1} \to s$, a keďže $a_k = s_k - s_{k-1}$:
$$\sum a_n \text{ konverguje} \;\Longrightarrow\; a_n \to 0.$$
**Použitie:** ak $a_n \not\to 0$, rad **diverguje** ($\sum\frac{n}{n+1}$, $\sum(-1)^n$, $\sum\left(1 + \frac1n\right)^n$).
Obrátene to **neplatí**: harmonický rad $\sum\frac1n$ má $a_n \to 0$, a predsa diverguje
(bloky $\frac13 + \frac14 > \frac12$, $\frac15 + \dots + \frac18 > \frac12$, … — súčet rastie nad všetky medze).

::: drill d16-nutna

## Geometrický rad / Геометрический ряд

$$\sum_{n=1}^\infty a_1q^{n-1} = a_1 + a_1q + a_1q^2 + \dots, \qquad s_k = a_1\frac{1-q^k}{1-q}.$$
Pre $|q| < 1$ je $q^k \to 0$ a rad konverguje so súčtom $\boxed{s = \frac{a_1}{1-q}}$ (prvý člen lomeno $1 - q$).
Pre $|q| \ge 1$ rad diverguje ($a_n \not\to 0$).

$0{,}\overline{9} = \frac{9/10}{1 - 1/10} = 1$; $\;\sum_{n=0}^\infty 5\left(-\frac12\right)^n = \frac{5}{1 + \frac12} = \frac{10}{3}$.

::: drill d16-geometricky

> Pozor na prvý člen: $\sum_{n=1}^\infty\left(\frac23\right)^n$ začína $\frac23$, teda súčet je $\frac{2/3}{1/3} = 2$, nie $3$.

## Alternujúce rady / Знакочередующиеся ряды

Rad $\sum(-1)^{n+1}b_n$ s $b_n > 0$ je alternujúci. **Leibnizovo kritérium:** ak $\{b_n\}$ je (od istého indexu)
nerastúca a $b_n \to 0$, rad konverguje. Napr. $1 - \frac12 + \frac13 - \frac14 + \dots$ konverguje (súčet $\ln 2$),
hoci $\sum\frac1n$ diverguje — hovoríme o **relatívnej** konvergencii. Ak konverguje aj $\sum|a_n|$, konvergencia je **absolútna**.

## Porovnávacie kritérium / Признак сравнения

Nech $0 \le a_n \le b_n$ (od istého $n_0$). Potom

- $\sum b_n$ konverguje ⇒ $\sum a_n$ konverguje (**menší** rad pod konvergentným);
- $\sum a_n$ diverguje ⇒ $\sum b_n$ diverguje (**väčší** rad nad divergentným).

Na porovnanie potrebujeme zásobu známych radov — **$p$-rady**:
$$\sum_{n=1}^\infty\frac{1}{n^p}\ \text{konverguje} \iff p > 1.$$

**Limitné porovnanie** (prakticky najpoužívanejšie): ak $a_n, b_n > 0$ a $\lim\frac{a_n}{b_n} = c \in (0, \infty)$,
oba rady sa správajú rovnako. Za $b_n$ berieme „vedúci člen": $\frac{n+1}{n^2+1} \sim \frac1n$ → diverguje;
$\frac{3}{n^2+1} \sim \frac{3}{n^2}$ → konverguje; $\frac{6n}{(n^2+4)^{3/2}} \sim \frac{6}{n^2}$ → konverguje.

::: quiz
Rad $\sum\frac{\sqrt n}{n^2+1}$
- [x] konverguje — správa sa ako $\sum\frac{1}{n^{3/2}}$
- [ ] diverguje — správa sa ako $\sum\frac1n$
- [ ] diverguje — nesplní nutnú podmienku
> $\frac{\sqrt n}{n^2+1} \sim \frac{n^{1/2}}{n^2} = \frac{1}{n^{3/2}}$, $p = \frac32 > 1$.
:::

## Odmocninové a podielové kritérium / Признаки Коши и Даламбера

| kritérium | $L$ | záver |
|---|---|---|
| **Cauchyho odmocninové** ($a_n \ge 0$) | $L = \lim\sqrt[n]{a_n}$ | $L < 1$ konverguje, $L > 1$ diverguje, $L = 1$ nerozhodne |
| **d'Alembertovo podielové** ($a_n > 0$) | $L = \lim\frac{a_{n+1}}{a_n}$ | rovnako |

Myšlienka: ak $\sqrt[n]{a_n} \approx L < 1$, členy sa správajú ako geometrický rad s kvocientom $L$.

- odmocninové sa hodí, keď je **celý člen $n$-tou mocninou**: $\sum\left(\frac{3n+1}{5n-2}\right)^n$, $L = \frac35 < 1$ → konverguje;
- podielové sa hodí pri **faktoriáloch a exponenciálach**: $\sum\frac{2^n}{n!}$, $\frac{a_{n+1}}{a_n} = \frac{2}{n+1} \to 0$ → konverguje;
  $\sum\frac{n!}{3^n}$: $\frac{n+1}{3} \to \infty$ → diverguje.

> Pri $p$-radoch dávajú obe kritériá $L = 1$ — nerozhodnú. Vtedy porovnanie alebo integrálne kritérium.

::: drill d16-podiel

<details class="solution" markdown="1">
<summary>Cvičenie 12 e): $\sum\frac{(n+1)^n}{(n+1)!}$</summary>

Podiel: $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+2)^{n+1}}{(n+2)!}\cdot\dfrac{(n+1)!}{(n+1)^n} = \dfrac{(n+2)^n}{(n+1)^n} = \left(1 + \dfrac{1}{n+1}\right)^n \to e > 1$
→ rad **diverguje**.

</details>

## Integrálne kritérium / Интегральный признак

Nech $f$ je spojitá, nezáporná a nerastúca na $[n_0, \infty)$ a $a_n = f(n)$. Potom
$$\sum_{n=n_0}^\infty a_n \text{ konverguje} \iff \int_{n_0}^\infty f(x)\,dx \text{ konverguje}.$$
**Prečo:** na $[n, n+1]$ je $f(n+1) \le f(x) \le f(n)$ — obdĺžniky pod a nad grafom porovnajú súčet s integrálom.

- $p$-rady: $\int_1^\infty x^{-p}dx$ je konečný práve pre $p > 1$;
- $\sum\frac{1}{n\ln n}$: $\int_2^\infty\frac{dx}{x\ln x} = \big[\ln\ln x\big]_2^\infty = \infty$ → diverguje (hraničný prípad);
- $\sum\frac{1}{n\ln^2 n}$: $\int_2^\infty\frac{dx}{x\ln^2 x} = \left[-\frac{1}{\ln x}\right]_2^\infty = \frac{1}{\ln 2}$ → konverguje;
  všeobecne $\sum\frac{1}{n(\ln n)^p}$ konverguje práve pre $p > 1$ (cvičenie 12 d).

## Ako postupovať / Алгоритм

1. **Nutná podmienka:** ide $a_n \to 0$? Ak nie, diverguje.
2. Je to **geometrický** alebo **teleskopický** rad? → priamo súčet.
3. **Alternujúci?** → Leibniz (a prípadne absolútna konvergencia).
4. **Racionálny výraz / odmocniny** → limitné porovnanie s $\frac{1}{n^p}$.
5. **Faktoriály, $a^n$** → podielové; **celé na $n$-tú** → odmocninové.
6. **$\ln n$ v menovateli s $n$** → integrálne kritérium.

<div class="tip" markdown="1">
**RU — шпаргалка:** $a_n\not\to0$ ⇒ расходится; геометрический: $|q|<1$, $s = \frac{a_1}{1-q}$; $\sum\frac1{n^p}$ сходится ⇔ $p>1$;
факториалы → Даламбер; всё в степени $n$ → Коши; $\ln n$ → интегральный признак; многочлены → сравнение по старшим степеням.
</div>
