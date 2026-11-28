## Prečo určitý integrál / Зачем определённый интеграл

Obsah obdĺžnika či lichobežníka poznáme z geometrie. Ako však zmerať obsah oblasti pod **krivkou** — medzi grafom
spojitej $f \ge 0$, osou $x$ a priamkami $x = a$, $x = b$? Myšlienka: krivkovú oblasť nahradíme množstvom úzkych
obdĺžnikov a necháme ich šírku klesať k nule.

## Riemannov integrál / Интеграл Римана

**Delenie** intervalu: $a = x_0 < x_1 < \dots < x_n = b$, $\Delta x_i = x_i - x_{i-1}$, **norma** $\|D\| = \max\Delta x_i$.
V každom $[x_{i-1}, x_i]$ zvolíme bod $\xi_i$ a vytvoríme obdĺžnik s obsahom $f(\xi_i)\Delta x_i$.

**Integrálny (Riemannov) súčet** $\displaystyle S_D(f) = \sum_{i=1}^n f(\xi_i)\,\Delta x_i$. Pri rovnomernom delení a pravých koncoch
$$S_n = \sum_{i=1}^n f\left(a + i\frac{b-a}{n}\right)\frac{b-a}{n}.$$

**Definícia.** $f$ je *riemannovsky integrovateľná* na $[a, b]$, ak existuje číslo $I$ také, že pre **každú** voľbu delení
a bodov $\xi_i$ platí $\lim\limits_{\|D\|\to 0}\sum f(\xi_i)\Delta x_i = I$. Píšeme $I = \int_a^b f(x)\,dx$.

- každá funkcia **spojitá** na $[a, b]$ je integrovateľná;
- integrovateľné sú aj po častiach spojité funkcie s konečným počtom skokov; funkcia však musí byť **ohraničená**;
- hodnota funkcie v jednom bode integrál nezmení.

<div class="tip" markdown="1">
**RU:** определённый интеграл — это **число** (предел интегральных сумм), неопределённый — **семейство функций**.
Связывает их формула Ньютона–Лейбница.
</div>

**Integrál je orientovaný obsah.** Kde $f < 0$, príspevky sú záporné. Geometrický obsah je vždy nezáporný:
$$P = \int_a^b |f(x)|\,dx.$$

::: drill d13-obsah

## Vlastnosti / Свойства

- $\int_a^a f = 0$, $\;\int_b^a f = -\int_a^b f$ (orientácia hraníc);
- linearita: $\int_a^b(\alpha f + \beta g) = \alpha\int_a^b f + \beta\int_a^b g$;
- aditivita: $\int_a^b f = \int_a^c f + \int_c^b f$;
- monotónnosť: $f \le g$ na $[a, b]$ ⇒ $\int_a^b f \le \int_a^b g$; aj $\left|\int_a^b f\right| \le \int_a^b|f|$;
- **symetria** na $[-a, a]$: párna funkcia → $2\int_0^a f$, nepárna funkcia → $0$.

::: drill d13-symetria

**Veta o strednej hodnote.** Ak je $f$ spojitá na $[a, b]$, existuje $c \in [a, b]$ s
$$\int_a^b f(x)\,dx = f(c)(b-a), \qquad \bar f = \frac{1}{b-a}\int_a^b f(x)\,dx \ \text{je priemerná hodnota } f.$$
Napr. $f(x) = x^2$ na $[0, 3]$: $\bar f = \frac13\cdot 9 = 3$ a $c^2 = 3$, $c = \sqrt3$.

## Newtonov–Leibnizov vzorec / Формула Ньютона–Лейбница

Pre spojitú $f$ definujme **funkciu hornej hranice** $\Phi(x) = \int_a^x f(t)\,dt$. Pri malom $h$ je prírastok
$\Phi(x+h) - \Phi(x) \approx f(x)\,h$, teda $\Phi'(x) = f(x)$ — integrál s premennou hornou hranicou je primitívna funkcia.
Z toho:

$$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a), \qquad F' = f.$$

Konštanta $C$ sa pri odčítaní vždy zruší, preto ju pri určitom integráli nepíšeme.

$$\int_1^2\left(x^2 + \frac1x\right)dx = \left[\frac{x^3}{3} + \ln x\right]_1^2 = \frac83 + \ln 2 - \frac13 = \frac73 + \ln 2.$$

::: drill d13-newton-leibniz

> **Najčastejšie chyby:** zámena poradia ($F(a) - F(b)$), zabudnuté zátvorky pri dosadení dolnej hranice
> ($-\left(\frac13 + 0\right)$), použitie vzorca na funkciu, ktorá na $[a, b]$ nie je spojitá (napr. $\int_{-1}^1\frac{dx}{x^2}$ — **nie je** $-2$!).

## Substitúcia a per partes v určitom integráli / Замена и по частям

**Substitúcia má dve korektné podoby:** pri $t = \varphi(x)$

1. zmeníme aj hranice ($t_a = \varphi(a)$, $t_b = \varphi(b)$) a celý výpočet dokončíme v $t$, alebo
2. vypočítame neurčitý integrál, vrátime sa k $x$ a dosadíme pôvodné hranice.

Miešať tieto prístupy nesmieme (dosadiť $x$-ové hranice do funkcie $t$).

$$\int_0^{\pi/2}\frac{\sin x}{\cos^2 x - 5\cos x + 6}dx \;\overset{t = \cos x}{=}\; \int_0^1\frac{dt}{(t-2)(t-3)} = \Big[\ln|t-3| - \ln|t-2|\Big]_0^1 = \ln 2 - \ln\frac32 = \ln\frac43.$$
(Hranice: $x = 0 \to t = 1$, $x = \frac\pi2 \to t = 0$; znamienko z $dt = -\sin x\,dx$ otočí hranice späť.)

**Per partes:** $\displaystyle\int_a^b u v'\,dx = \Big[uv\Big]_a^b - \int_a^b u'v\,dx$. Napr.
$\int_1^e\ln^2 x\,dx = \big[x\ln^2 x\big]_1^e - 2\int_1^e\ln x\,dx = e - 2\big[x\ln x - x\big]_1^e = e - 2$.

::: quiz
$\int_0^2 x e^{x^2}dx$ so substitúciou $t = x^2$ má nové hranice
- [x] od $0$ do $4$
- [ ] od $0$ do $2$
- [ ] od $0$ do $\sqrt2$
> $x = 0 \to t = 0$, $x = 2 \to t = 4$; výsledok $\frac12(e^4 - 1)$.
:::

## Obsah rovinnej oblasti / Площадь плоской фигуры

- $f \ge 0$ na $[a, b]$: $P = \int_a^b f(x)\,dx$; ak $f$ mení znamienko, rozdelíme interval v nulových bodoch.
- **Medzi dvoma grafmi** ($f \ge g$ na $[a, b]$): $\displaystyle P = \int_a^b\big(f(x) - g(x)\big)dx$ — **horná mínus dolná**.
- Ak sa grafy na intervale pretínajú, oblasť rozdelíme na časti (na každej je iná funkcia „hore").
- Niekedy je pohodlnejšie integrovať podľa $y$: $P = \int_c^d\big(R(y) - L(y)\big)dy$ (pravá mínus ľavá).

**Univerzálny postup:** 1) náčrt grafov a označenie oblasti; 2) priesečníky a nuly → hranice;
3) na každom úseku určiť hornú a dolnú funkciu; 4) integrovať a sčítať.

<details class="solution" markdown="1">
<summary>Príklad: oblasť medzi $y = x^2$ a $y = 2x$</summary>

Priesečníky: $x^2 = 2x$ ⇒ $x = 0$, $x = 2$. Na $(0, 2)$ je $2x \ge x^2$ (napr. $x = 1$: $2 > 1$).
$$P = \int_0^2(2x - x^2)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac83 = \frac43.$$

</details>

<details class="solution" markdown="1">
<summary>Príklad: $y = x^3$ a $y = 4x$ (cvičenie 11, 2a)</summary>

Priesečníky: $x^3 = 4x$ ⇒ $x \in \{-2, 0, 2\}$. Na $(-2, 0)$ je hore $x^3$, na $(0, 2)$ je hore $4x$. Kvôli symetrii (obe funkcie nepárne)
$$P = 2\int_0^2(4x - x^3)\,dx = 2\left[2x^2 - \frac{x^4}{4}\right]_0^2 = 2(8 - 4) = 8.$$
Pozor: $\int_{-2}^2(4x - x^3)dx = 0$ — orientovaný obsah, nie geometrický.

</details>

## Objem, dĺžka krivky, povrch / Объём, длина дуги, площадь поверхности

Tieto vzorce sú z cvičenia 11 (rotácia okolo osi $x$):

| veličina | vzorec |
|---|---|
| objem telesa z oblasti pod $f \ge 0$ | $V = \pi\displaystyle\int_a^b f^2(x)\,dx$ |
| objem medzi $f \ge g \ge 0$ | $V = \pi\displaystyle\int_a^b\big(f^2(x) - g^2(x)\big)dx$ (nie $(f-g)^2$!) |
| dĺžka grafu | $L = \displaystyle\int_a^b\sqrt{1 + f'^2(x)}\,dx$ |
| povrch rotačnej plochy | $S = 2\pi\displaystyle\int_a^b f(x)\sqrt{1 + f'^2(x)}\,dx$ |

**Odkiaľ:** objem je súčet tenkých valcov (kotúčov) s polomerom $f(x)$ a hrúbkou $dx$; dĺžka je súčet preponiek
$\sqrt{dx^2 + dy^2} = \sqrt{1 + f'^2}\,dx$; povrch je súčet pásikov s obvodom $2\pi f(x)$ a šírkou $\sqrt{1+f'^2}\,dx$.

<details class="solution" markdown="1">
<summary>Príklad: dĺžka $y = 1 - \ln(\cos x)$ na $[0, \frac\pi4]$</summary>

$y' = \frac{\sin x}{\cos x} = \operatorname{tg} x$, $1 + \operatorname{tg}^2 x = \frac{1}{\cos^2 x}$, teda
$$L = \int_0^{\pi/4}\frac{dx}{\cos x} = \Big[\ln\left|\operatorname{tg}x + \tfrac{1}{\cos x}\right|\Big]_0^{\pi/4} = \ln(1 + \sqrt2).$$

</details>

<details class="solution" markdown="1">
<summary>Príklad: povrch gule — $y = \sqrt{9 - x^2}$ na $[0, 2]$</summary>

$y' = \frac{-x}{\sqrt{9-x^2}}$, $1 + y'^2 = \frac{9}{9-x^2}$, preto $y\sqrt{1+y'^2} = 3$ a $S = 2\pi\int_0^2 3\,dx = 12\pi$.
(Pás gule výšky $h$ má povrch $2\pi R h$ — tu $2\pi\cdot3\cdot2$.)

</details>

::: quiz
Oblasť medzi $y = 2$ a $y = 6 - x^2$ rotuje okolo osi $x$. Správny integrál pre objem je
- [x] $\pi\int_{-2}^2\big((6-x^2)^2 - 4\big)dx$
- [ ] $\pi\int_{-2}^2(4 - x^2)^2dx$
- [ ] $\int_{-2}^2(4 - x^2)\,dx$
> Teleso je „valec mínus dutina": rozdiel štvorcov polomerov, nie štvorec rozdielu. Výsledok $\frac{384\pi}{5}$.
:::

<div class="tip" markdown="1">
**RU — итог:** 1) Ньютон–Лейбниц: $F(b) - F(a)$, скобки при нижнем пределе; 2) замена — меняем пределы или возвращаемся к $x$;
3) площадь — «верхняя минус нижняя», делить по точкам пересечения; 4) объём — $\pi\int(f^2 - g^2)$; длина — $\int\sqrt{1+f'^2}$;
поверхность — $2\pi\int f\sqrt{1+f'^2}$.
</div>
