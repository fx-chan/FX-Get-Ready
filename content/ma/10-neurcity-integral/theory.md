## Základná otázka / Главный вопрос

Derivovanie odpovedá na otázku „ako rýchlo sa funkcia mení". Integrovanie ide **opačným smerom**:
*akú funkciu treba derivovať, aby sme dostali zadanú funkciu $f$?*

<div class="tip" markdown="1">
**RU:** интегрирование — обратная операция к дифференцированию. Ищем функцию $F$, у которой $F' = f$.
Любой результат **всегда** можно проверить производной — это главный инструмент на písomke.
</div>

## Primitívna funkcia a neurčitý integrál / Первообразная и неопределённый интеграл

**Definícia.** Funkcia $F$ je *primitívna funkcia* k funkcii $f$ na intervale $I$, ak
$$F'(x) = f(x) \quad \text{pre každé } x \in I.$$

Príklad: k $f(x) = 2x$ je primitívna $F(x) = x^2$, lebo $(x^2)' = 2x$. Nie je však jediná: aj $x^2 + 5$,
$x^2 - \pi$, … majú deriváciu $2x$, lebo derivácia konštanty je nula. Platí aj opak: **na intervale** sa dve primitívne
funkcie líšia iba o konštantu (ak $(F - G)' = 0$ na intervale, $F - G$ je konštantná — dôsledok Lagrangeovej vety).

**Neurčitý integrál** je množina všetkých primitívnych funkcií:
$$\int f(x)\,dx = F(x) + C, \qquad C \in \mathbb{R}.$$
$\int$ je znak integrálu, $f(x)$ *integrand*, $dx$ určuje *integračnú premennú*. Geometricky: každé $C$ posunie graf
zvislo, ale smernice dotyčníc (teda derivácia) zostanú rovnaké.

### Prečo záleží na intervale / Почему важен интервал

$f(x) = \frac1x$ je definovaná na $(-\infty, 0) \cup (0, \infty)$ — na **dvoch** intervaloch. Na každom platí
$$\int \frac{dx}{x} = \ln|x| + C.$$
Absolútna hodnota je tam preto, že pre $x < 0$ je $(\ln(-x))' = \frac{-1}{-x} = \frac1x$. Na každom z intervalov môže byť
konštanta iná ($\ln|x| + C_1$ pre $x<0$, $\ln|x| + C_2$ pre $x > 0$) — preto výsledky „platia na každom intervale osobitne".

::: drill d10-skuska

> **Kontrola integrálu je vždy derivácia výsledku.** Niekedy je jednoduchšie výsledok uhádnuť a overiť než odvodiť:
> $\left(\ln\left(x + \sqrt{1+x^2}\right)\right)' = \frac{1 + \frac{x}{\sqrt{1+x^2}}}{x + \sqrt{1+x^2}} = \frac{1}{\sqrt{1+x^2}}$.

## Linearita a tabuľka základných integrálov / Линейность и таблица

**Linearita:** pre konštanty $a, b$
$$\int \big(af(x) \pm bg(x)\big)dx = a\int f(x)\,dx \pm b\int g(x)\,dx.$$
Konštantu teda vyberieme pred integrál a súčet integrujeme po členoch. **Pozor:** pre súčin ani podiel takéto pravidlo
**neplatí** — $\int fg \ne \int f\cdot\int g$. Na súčiny máme per partes a substitúciu.

| integrand | primitívna funkcia | poznámka |
|---|---|---|
| $x^\alpha$, $\alpha \ne -1$ | $\dfrac{x^{\alpha+1}}{\alpha+1}$ | aj $\sqrt{x} = x^{1/2}$, $\frac{1}{x^3} = x^{-3}$ |
| $\dfrac1x$ | $\ln\lvert x\rvert$ | prípad $\alpha = -1$ |
| $e^x$ | $e^x$ | |
| $a^x$ ($a>0, a\ne1$) | $\dfrac{a^x}{\ln a}$ | |
| $\sin x$ | $-\cos x$ | znamienko! |
| $\cos x$ | $\sin x$ | |
| $\dfrac{1}{\cos^2 x}$ | $\operatorname{tg} x$ | |
| $\dfrac{1}{\sin^2 x}$ | $-\operatorname{cotg} x$ | |
| $\operatorname{tg} x$ | $-\ln\lvert\cos x\rvert$ | $= \int\frac{\sin x}{\cos x}$ |
| $\operatorname{cotg} x$ | $\ln\lvert\sin x\rvert$ | |
| $\dfrac{1}{1+x^2}$ | $\operatorname{arctg} x$ | |
| $\dfrac{1}{a^2+x^2}$ | $\dfrac1a\operatorname{arctg}\dfrac xa$ | $a > 0$ |
| $\dfrac{1}{\sqrt{1-x^2}}$ | $\arcsin x$ | |
| $\dfrac{1}{\sqrt{a^2-x^2}}$ | $\arcsin\dfrac xa$ | |
| $\dfrac{f'(x)}{f(x)}$ | $\ln\lvert f(x)\rvert$ | **logaritmická derivácia** — veľmi častá |
| $\dfrac{1}{\sqrt{x^2+a}}$ | $\ln\left\lvert x + \sqrt{x^2+a}\right\rvert$ | „dlhý logaritmus" |
| $\dfrac{1}{a^2-x^2}$ | $\dfrac{1}{2a}\ln\left\lvert\dfrac{a+x}{a-x}\right\rvert$ | z parciálnych zlomkov |

<div class="tip" markdown="1">
**RU:** таблицу нужно знать наизусть. Особенно $\int\frac{f'}{f} = \ln|f|$, $\int\frac{dx}{a^2+x^2} = \frac1a\operatorname{arctg}\frac xa$,
$\int\frac{dx}{\sqrt{a^2-x^2}} = \arcsin\frac xa$ — они встречаются в каждой задаче písomky.
</div>

::: drill d10-mocniny

**Dôležitý návyk: integračnú metódu vyberáme až po zjednodušení integrandu.**

$$\int\frac{3x^2+4x+2}{5x}\,dx = \int\left(\frac35x + \frac45 + \frac25\cdot\frac1x\right)dx = \frac{3}{10}x^2 + \frac45x + \frac25\ln|x| + C.$$

$$\int \operatorname{tg}^2 x\,dx = \int\left(\frac{1}{\cos^2 x} - 1\right)dx = \operatorname{tg} x - x + C \qquad (\text{z } 1 + \operatorname{tg}^2 x = \tfrac{1}{\cos^2 x}).$$

::: quiz
Koľko je $\int \frac{dx}{x^3}$?
- [ ] $\ln|x^3| + C$
- [x] $-\dfrac{1}{2x^2} + C$
- [ ] $\dfrac{x^{-4}}{-4} + C$
> $x^{-3}$: $\alpha = -3 \ne -1$, teda $\frac{x^{-2}}{-2}$. Logaritmus je len pre $\alpha = -1$.
:::

## Substitučná metóda / Метод замены переменной

Vychádza z **reťazového pravidla**: $\big(F(\varphi(x))\big)' = F'(\varphi(x))\,\varphi'(x)$. Ak $F' = f$, potom
$$\int f(\varphi(x))\,\varphi'(x)\,dx = F(\varphi(x)) + C.$$
Pri označení $t = \varphi(x)$ je $dt = \varphi'(x)\,dx$ a integrál prejde na $\int f(t)\,dt$.

**Štyri kroky:**

1. zvoľte $t = \varphi(x)$ — typicky „vnútro" zloženej funkcie, ktorého derivácia (až na konštantu) stojí vedľa;
2. vypočítajte $dt = \varphi'(x)\,dx$ a vyjadrite, čo treba (napr. $dx = \frac{dt}{3}$, $x\,dx = \frac{dt}{2}$);
3. prepíšte **celý** integrál do premennej $t$ a vypočítajte ho;
4. vráťte sa k $x$ a skontrolujte derivovaním.

> **Nemixujte premenné.** Po substitúcii nesmie v integráli zostať súčasne $x$ aj $t$. Ak $x$ nejde odstrániť,
> substitúcia je zle zvolená (alebo treba vyjadriť $x$ pomocou $t$).

**Lineárna vnútorná funkcia** — najčastejší prípad: $\int f(ax+b)\,dx = \frac1a F(ax+b) + C$.

$$\int\frac{dx}{3x+7} \;\overset{t = 3x+7,\ dt = 3dx}{=}\; \frac13\int\frac{dt}{t} = \frac13\ln|3x+7| + C,
\qquad \int(5-7x)^{21}dx = -\frac17\cdot\frac{(5-7x)^{22}}{22} + C.$$

::: drill d10-linearna

**Vnútro a jeho derivácia vedľa seba:**

- $\int \cos^4 x\sin x\,dx$: $t = \cos x$, $dt = -\sin x\,dx$ → $-\int t^4\,dt = -\frac{\cos^5 x}{5} + C$.
  (Voľba $t = \sin x$ by nepomohla — $\cos^4 x$ by nešiel vyjadriť cez $t$ bez odmocnín.)
- $\int 3x\sqrt{x^2+6}\,dx$: $t = x^2+6$, $dt = 2x\,dx$ → $\frac32\int t^{1/2}dt = (x^2+6)^{3/2} + C$.
- $\int\frac{dx}{x\ln x}$: $t = \ln x$, $dt = \frac{dx}{x}$ → $\int\frac{dt}{t} = \ln|\ln x| + C$ (na $(0,1)$ aj na $(1,\infty)$).
- $\int\frac{dx}{4+x^2} = \frac14\int\frac{dx}{1+(x/2)^2}$, $t = \frac x2$, $dx = 2dt$ → $\frac12\operatorname{arctg}\frac x2 + C$.

<details class="solution" markdown="1">
<summary>Riešený príklad: $\int \frac{\sin(\ln x)}{x}\,dx$ / Разбор</summary>

Vnútorná funkcia je $\ln x$ a jej derivácia $\frac1x$ stojí v integrande. Položíme $t = \ln x$, $dt = \frac{dx}{x}$:
$$\int\frac{\sin(\ln x)}{x}\,dx = \int\sin t\,dt = -\cos t + C = -\cos(\ln x) + C.$$
Skúška: $\left(-\cos(\ln x)\right)' = \sin(\ln x)\cdot\frac1x$. ✓

</details>

::: quiz
Ktorá substitúcia vyrieši $\int x e^{1-x^2}\,dx$?
- [x] $t = 1 - x^2$
- [ ] $t = x$
- [ ] $t = e^x$
> $dt = -2x\,dx$, teda $x\,dx = -\frac{dt}{2}$ a integrál je $-\frac12\int e^t dt = -\frac12 e^{1-x^2} + C$.
:::

## Metóda per partes / Интегрирование по частям

Zo vzorca pre deriváciu súčinu $(uv)' = u'v + uv'$ integrovaním a úpravou dostaneme
$$\int u\,v'\,dx = u\,v - \int u'\,v\,dx.$$
Cieľom je nahradiť pôvodný integrál **jednoduchším**. Funkciu $u$ budeme derivovať, $v'$ integrovať.

**Ako zvoliť $u$ a $v'$:**

- $u$ má byť po zderivovaní jednoduchšie, $v'$ musíme vedieť ľahko integrovať;
- **polynóm × $e^{ax}$, $\sin ax$, $\cos ax$** → $u$ = polynóm (každé per partes zníži stupeň o 1);
- **$\ln x$, $\operatorname{arctg} x$, $\arcsin x$ (× polynóm)** → $u$ = táto funkcia, $v'$ = polynóm (prípadne skrytá **1**);
- **$e^{ax}\sin bx$, $e^{ax}\cos bx$** → dvakrát per partes, vznikne rovnica pre pôvodný integrál.

Zápis na papier (ako na cvičení):
$$\int x e^x\,dx = \left|\begin{matrix}u = x & u' = 1\\ v' = e^x & v = e^x\end{matrix}\right| = xe^x - \int e^x\,dx = (x-1)e^x + C.$$
Keby sme zvolili $u = e^x$, $v' = x$, dostali by sme $\int\frac{x^2}{2}e^x\,dx$ — horší integrál.

::: drill d10-per-partes

**Skrytý faktor 1:**
$$\int\operatorname{arctg} x\,dx = \left|\begin{matrix}u = \operatorname{arctg} x & u' = \frac{1}{1+x^2}\\ v' = 1 & v = x\end{matrix}\right|
= x\operatorname{arctg} x - \int\frac{x}{1+x^2}dx = x\operatorname{arctg} x - \frac12\ln(1+x^2) + C.$$
Posledný integrál je typ $\frac{f'}{f}$ (substitúcia $t = 1 + x^2$).

**Opakované per partes:** $\int x^2e^x\,dx = x^2e^x - 2\int xe^x\,dx = (x^2 - 2x + 2)e^x + C$.
Pri polynóme stupňa $n$ treba najviac $n$ krokov.

<details class="solution" markdown="1">
<summary>„Cyklické" per partes: $I = \int e^x\cos x\,dx$ / Циклическое интегрирование</summary>

Prvé per partes ($u = \cos x$, $v' = e^x$): $I = e^x\cos x + \int e^x\sin x\,dx$.

Druhé per partes ($u = \sin x$, $v' = e^x$): $\int e^x\sin x\,dx = e^x\sin x - \int e^x\cos x\,dx = e^x\sin x - I$.

Spolu $I = e^x\cos x + e^x\sin x - I$, teda $2I = e^x(\sin x + \cos x)$ a
$$I = \frac{e^x}{2}(\sin x + \cos x) + C.$$
Pri oboch krokoch musí byť $u$ „rovnakého druhu" (oba razy goniometrická funkcia), inak sa vrátime na začiatok.
Konštantu $C$ pridáme až na konci.

</details>

::: quiz
Ako zvolíte $u$ a $v'$ v $\int x^3\ln x\,dx$?
- [x] $u = \ln x$, $v' = x^3$
- [ ] $u = x^3$, $v' = \ln x$
- [ ] per partes sa nedá použiť
> Integrovať $\ln x$ nevieme jednoducho, derivovať áno: $u' = \frac1x$, $v = \frac{x^4}{4}$, zvyšok $\int\frac{x^3}{4}dx$.
> Výsledok $\frac{x^4}{4}\ln x - \frac{x^4}{16} + C$.
:::

## Zaujímavosti a typické chyby / Типичные ошибки

Nie každá elementárna funkcia má **elementárnu** primitívnu funkciu: $\int e^{-x^2}dx$, $\int\frac{\sin x}{x}dx$,
$\int\frac{dx}{\ln x}$ existujú, ale nedajú sa zapísať pomocou bežných funkcií. Neúspech teda nemusí byť vaša chyba —
na písomke však takéto integrály nebudú.

| chyba | kontrola |
|---|---|
| chýba $+C$ | hľadáme celú rodinu funkcií |
| mocninový vzorec na $x^{-1}$ | je exponent naozaj $\ne -1$? |
| po substitúcii zostali dve premenné | prepísal som integrand aj $dx$? |
| stratený konštantný faktor ($\frac13$, $-\frac17$) | sedí derivácia vnútornej funkcie? |
| per partes integrál skomplikovalo | skúsiť opačnú voľbu $u$, $v'$ |
| chýba absolútna hodnota v $\ln$ | vznikol logaritmus z $\int\frac{f'}{f}$? |

<div class="tip" markdown="1">
**RU — алгоритм:** 1) упростить (раскрыть скобки, поделить, тождество); 2) табличный интеграл? 3) есть «внутренняя
функция и её производная» → замена; 4) произведение многочлена на $e^x$/$\sin$/$\cos$ или $\ln$/$\operatorname{arctg}$/$\arcsin$ →
по частям; 5) проверить производной.
</div>
