## Spojenie všetkých metód / Объединение методов

Základné vzorce, substitúciu, per partes a racionálne funkcie už vieme. Teraz ich použijeme na integrály, ktoré
treba najprv **vhodne transformovať**: rozpoznať štruktúru → zvoliť transformáciu → integrovať.

<div class="tip" markdown="1">
**RU:** цель любой подстановки здесь — превратить интеграл в **рациональный** (тот, что из урока 11) или в табличный.
</div>

## Mocniny sínusu a kosínusu / Степени синуса и косинуса

Pri $\int\sin^m x\cos^n x\,dx$ rozhoduje **parita exponentov**:

| prípad | postup |
|---|---|
| $m$ nepárne | oddelíme jeden $\sin x$, zvyšok cez $\sin^2 x = 1 - \cos^2 x$, $t = \cos x$ |
| $n$ nepárne | oddelíme jeden $\cos x$, zvyšok cez $\cos^2 x = 1 - \sin^2 x$, $t = \sin x$ |
| oba párne | polovičný uhol: $\sin^2 x = \frac{1-\cos 2x}{2}$, $\cos^2 x = \frac{1+\cos 2x}{2}$ |

$$\int\sin^3 x\cos^2 x\,dx = \int(1-\cos^2 x)\cos^2 x\,\sin x\,dx \overset{t = \cos x}{=} -\int(t^2 - t^4)\,dt = -\frac{\cos^3 x}{3} + \frac{\cos^5 x}{5} + C.$$

$$\int\sin^2 x\cos^2 x\,dx = \int\frac{\sin^2 2x}{4}dx = \int\frac{1-\cos 4x}{8}dx = \frac x8 - \frac{\sin 4x}{32} + C.$$

::: drill d12-parita

::: quiz
Ako začať $\int\sin^4 x\cos^2 x\,dx$?
- [ ] $t = \sin x$
- [ ] $t = \cos x$
- [x] vzorce pre polovičný uhol (oba exponenty párne)
> Pri párnych exponentoch by substitúcia nechala odmocninu: $\cos x\,dx$ nie je k dispozícii celé.
:::

## Mocniny tangensu a súčiny rôznych uhlov / Тангенс и произведения

Kľúčová identita: $1 + \operatorname{tg}^2 x = \frac{1}{\cos^2 x} = (\operatorname{tg} x)'$. Z nej
$\int\operatorname{tg}^2 x\,dx = \operatorname{tg} x - x + C$ a
$$\int\operatorname{tg}^3 x\,dx = \int\operatorname{tg} x\,(1 + \operatorname{tg}^2 x)\,dx - \int\operatorname{tg} x\,dx = \frac{\operatorname{tg}^2 x}{2} + \ln|\cos x| + C.$$
Iná cesta ($t = \cos x$) dá $\ln|\cos x| + \frac{1}{2\cos^2 x} + C$ — **to isté** až na konštantu, lebo
$\frac{1}{2\cos^2 x} = \frac12 + \frac12\operatorname{tg}^2 x$. Rôzne tvary výsledku sú v poriadku, ak sa líšia o konštantu.

**Súčiny s rôznymi uhlami** zmeníme na súčty:
$$\sin\alpha\cos\beta = \tfrac12\big(\sin(\alpha+\beta) + \sin(\alpha-\beta)\big),\quad
\cos\alpha\cos\beta = \tfrac12\big(\cos(\alpha+\beta) + \cos(\alpha-\beta)\big),\quad
\sin\alpha\sin\beta = \tfrac12\big(\cos(\alpha-\beta) - \cos(\alpha+\beta)\big).$$
$$\int\sin 2x\cos 5x\,dx = \frac12\int(\sin 7x - \sin 3x)\,dx = -\frac{\cos 7x}{14} + \frac{\cos 3x}{6} + C.$$

## Univerzálna goniometrická substitúcia / Универсальная подстановка

Pre $t = \operatorname{tg}\frac x2$ (na $(-\pi, \pi)$) platí
$$\sin x = \frac{2t}{1+t^2}, \qquad \cos x = \frac{1-t^2}{1+t^2}, \qquad dx = \frac{2\,dt}{1+t^2}.$$
**Každá** racionálna funkcia $\sin x$ a $\cos x$ sa tak zmení na racionálnu funkciu $t$. Je to univerzálne, ale často
výpočtovo ťažké — použite ju, keď nič jednoduchšie nefunguje.

<details class="solution" markdown="1">
<summary>Odvodenie vzorcov / Откуда формулы</summary>

$\sin x = 2\sin\frac x2\cos\frac x2 = \frac{2\operatorname{tg}\frac x2}{1 + \operatorname{tg}^2\frac x2}$ (vydelíme $1 = \sin^2\frac x2 + \cos^2\frac x2$),
podobne $\cos x = \cos^2\frac x2 - \sin^2\frac x2 = \frac{1 - t^2}{1 + t^2}$. Z $x = 2\operatorname{arctg} t$ je $dx = \frac{2\,dt}{1+t^2}$.

</details>

$$\int\frac{dx}{1+\sin x} = \int\frac{\frac{2\,dt}{1+t^2}}{1 + \frac{2t}{1+t^2}} = \int\frac{2\,dt}{(t+1)^2} = -\frac{2}{1+\operatorname{tg}\frac x2} + C.$$
Alternatíva: rozšíriť $1 - \sin x$: $\frac{1-\sin x}{\cos^2 x} = \frac{1}{\cos^2 x} - \frac{\sin x}{\cos^2 x}$, teda $\operatorname{tg} x - \frac{1}{\cos x} + C$.

Ak integrand obsahuje iba **párne mocniny** $\sin x$, $\cos x$ (alebo $\operatorname{tg} x$), stačí jednoduchšia $t = \operatorname{tg} x$:
$\sin^2 x = \frac{t^2}{1+t^2}$, $\cos^2 x = \frac{1}{1+t^2}$, $dx = \frac{dt}{1+t^2}$.

::: drill d12-univerzalna

## Odmocniny z lineárnych výrazov / Корни из линейных выражений

Ak integrand obsahuje $\sqrt[n]{ax+b}$, položíme $t = \sqrt[n]{ax+b}$. Potom $x = \frac{t^n - b}{a}$, $dx = \frac na t^{n-1}dt$ a vznikne
racionálna funkcia $t$.

**Viac odmocnín toho istého výrazu:** pri $\sqrt[m]{x}$ a $\sqrt[n]{x}$ volíme $t = \sqrt[k]{x}$ s $k = \mathrm{NSN}(m, n)$ —
všetky odmocniny sa stanú celými mocninami $t$. Napr. $\sqrt x$, $\sqrt[3]x$, $\sqrt[4]x$ → $k = 12$, $x = t^{12}$, $dx = 12t^{11}dt$.

<details class="solution" markdown="1">
<summary>Príklad z prednášky: $\int\frac{\sqrt[4]{x}}{\sqrt[3]{x} + \sqrt{x}}\,dx$</summary>

$t = \sqrt[12]{x}$: $\sqrt[4]x = t^3$, $\sqrt[3]x = t^4$, $\sqrt x = t^6$, $dx = 12t^{11}dt$:
$$I = \int\frac{t^3\cdot 12t^{11}}{t^4 + t^6}dt = 12\int\frac{t^{10}}{1+t^2}dt.$$
Delenie: $\frac{t^{10}}{1+t^2} = t^8 - t^6 + t^4 - t^2 + 1 - \frac{1}{1+t^2}$, preto
$$I = 12\left(\frac{t^9}{9} - \frac{t^7}{7} + \frac{t^5}{5} - \frac{t^3}{3} + t - \operatorname{arctg} t\right) + C, \quad t = \sqrt[12]{x}.$$

</details>

::: drill d12-nsn

> **Typ úlohy 3 na písomke:** $\int\frac{\sqrt[6]{x}}{x\left(1 + \sqrt[3]{x}\right)}dx$ — tu $t = \sqrt[6]{x}$, $x = t^6$,
> $\sqrt[3]{x} = t^2$, a integrál sa zjednoduší na $\int\frac{6\,dt}{1+t^2}$. Pozri lekciu *Písomka 2*.

Lineárna lomená funkcia $\sqrt[n]{\frac{ax+b}{cx+d}}$: položíme $t^n = \frac{ax+b}{cx+d}$, **najprv vyjadríme** $x = \frac{b - dt^n}{ct^n - a}$
a až potom derivujeme.

## Odmocniny z kvadratických výrazov / Корни из квадратичных выражений

Výraz pod odmocninou **doplníme na štvorec**; vznikne jeden z troch tvarov:

| tvar | substitúcia | prečo |
|---|---|---|
| $\sqrt{a^2 - u^2}$ | $u = a\sin t$ | $a^2 - a^2\sin^2 t = a^2\cos^2 t$ |
| $\sqrt{a^2 + u^2}$ | $u = a\operatorname{tg} t$ | $1 + \operatorname{tg}^2 t = \frac{1}{\cos^2 t}$ |
| $\sqrt{u^2 - a^2}$ | $u = \frac{a}{\cos t}$ | $\frac{1}{\cos^2 t} - 1 = \operatorname{tg}^2 t$ |

> $\sqrt{\cos^2 t} = |\cos t|$. Absolútnu hodnotu odstránime len vtedy, keď zvolíme interval, kde poznáme znamienko
> (pre $u = a\sin t$ berieme $t \in (-\frac\pi2, \frac\pi2)$, kde $\cos t > 0$).

<details class="solution" markdown="1">
<summary>Príklad: $\int\frac{(x-1)^2}{\sqrt{8+2x-x^2}}\,dx$</summary>

Doplnenie: $8 + 2x - x^2 = 9 - (x-1)^2$; $u = x - 1$: $I = \int\frac{u^2}{\sqrt{9-u^2}}du$.
Teraz $u = 3\sin t$, $du = 3\cos t\,dt$, $\sqrt{9-u^2} = 3\cos t$:
$$I = 9\int\sin^2 t\,dt = \frac92 t - \frac94\sin 2t + C.$$
Späť: $t = \arcsin\frac u3$, $\sin 2t = 2\sin t\cos t = \frac{2u\sqrt{9-u^2}}{9}$:
$$I = \frac92\arcsin\frac{x-1}{3} - \frac{x-1}{2}\sqrt{8+2x-x^2} + C.$$

</details>

Pre $\sqrt{x^2+4}$ (substitúcia $x = 2\operatorname{tg} t$) vyjde $\int\sqrt{x^2+4}\,dx = \frac x2\sqrt{x^2+4} + 2\ln\left|x + \sqrt{x^2+4}\right| + C$.
Alternatívou sú **Eulerove substitúcie** ($\sqrt{ax^2+bx+c} = \sqrt a\,x + t$ pre $a > 0$), ktoré vedú priamo na racionálnu funkciu.

## Transcendentné a kombinované integrály / Комбинированные интегралы

Neexistuje jediný postup; typická skladba je **úprava → substitúcia → per partes → racionálny rozklad**:

- exponenciála so zloženým exponentom → substitúcia ($\int x^3e^{-x^4}dx = -\frac14e^{-x^4} + C$);
- logaritmus alebo cyklometrická funkcia → per partes;
- zvyšný algebraický podiel → delenie alebo parciálne zlomky.

Súčet rozdelíme na samostatné integrály — napr. $\int\frac{2x - \arcsin x}{\sqrt{1-x^2}}dx$:
$\int\frac{2x}{\sqrt{1-x^2}}dx = -2\sqrt{1-x^2}$ (substitúcia $t = 1 - x^2$) a $\int\frac{\arcsin x}{\sqrt{1-x^2}}dx = \frac{\arcsin^2 x}{2}$ ($t = \arcsin x$).

::: quiz
Ktorá substitúcia sa hodí pre $\int\frac{e^x}{1+e^{2x}}\,dx$?
- [x] $t = e^x$
- [ ] $t = \operatorname{tg}\frac x2$
- [ ] per partes
> $dt = e^x dx$ a $e^{2x} = t^2$: $\int\frac{dt}{1+t^2} = \operatorname{arctg} e^x + C$.
:::

## Ako vybrať metódu / Как выбрать метод

1. Dá sa integrand zjednodušiť alebo rozložiť na súčet?
2. Zodpovedá základnému vzorcu?
3. Obsahuje vnútornú funkciu spolu s jej deriváciou? → substitúcia.
4. Je racionálny? → delenie a parciálne zlomky.
5. Je goniometrický? → parita, identity, súčinové vzorce, $\operatorname{tg}\frac x2$.
6. Obsahuje odmocninu? → racionalizovať ($t = \sqrt[k]{\dots}$) alebo doplniť na štvorec.
7. Obsahuje $\ln$ alebo cyklometrickú funkciu? → per partes.

| chyba | kontrola |
|---|---|
| nevhodná parita pri $\sin^m x\cos^n x$ | ktorý exponent je nepárny? |
| znamienko v súčinovom vzorci | overiť na jednoduchom uhle |
| zabudnuté $dx = \frac{2\,dt}{1+t^2}$ | prepísal som aj diferenciál? |
| zlý spoločný exponent odmocnín | vzal som NSN? |
| $\sqrt{\cos^2 t} = \cos t$ bez podmienky | na akom intervale je $\cos t > 0$? |
| predčasná spätná substitúcia | je integrál najprv celý vyriešený v $t$? |

Niektoré integrály ($\int e^{-x^2}dx$, $\int\frac{\sin x}{x}dx$, $\int\frac{dx}{\ln x}$) nemajú elementárnu primitívnu funkciu —
rozpoznať hranice metód je tiež súčasť integrálneho počtu.

<div class="tip" markdown="1">
**RU — главное:** интегрирование — не угадывание, а распознавание структуры, сведение к известному типу и проверка производной.
</div>
