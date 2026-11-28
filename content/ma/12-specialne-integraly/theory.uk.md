## Поєднання всіх методів

Основні формули, підстановку, інтегрування частинами й раціональні функції ми вже знаємо. Тепер застосуємо їх до інтегралів, які
спершу треба **вдало перетворити**: розпізнати структуру → обрати перетворення → проінтегрувати.

<div class="tip" markdown="1">
**Мета:** кожна підстановка в цьому уроці має звести інтеграл до **раціонального** (з уроку 11) або до табличного.
</div>

## Степені синуса й косинуса

Для $\int\sin^m x\cos^n x\,dx$ вирішує **парність показників**:

| випадок | спосіб |
|---|---|
| $m$ непарне | відокремлюємо один $\sin x$, решту — через $\sin^2 x = 1 - \cos^2 x$, $t = \cos x$ |
| $n$ непарне | відокремлюємо один $\cos x$, решту — через $\cos^2 x = 1 - \sin^2 x$, $t = \sin x$ |
| обидва парні | половинний кут: $\sin^2 x = \frac{1-\cos 2x}{2}$, $\cos^2 x = \frac{1+\cos 2x}{2}$ |

$$\int\sin^3 x\cos^2 x\,dx = \int(1-\cos^2 x)\cos^2 x\,\sin x\,dx \overset{t = \cos x}{=} -\int(t^2 - t^4)\,dt = -\frac{\cos^3 x}{3} + \frac{\cos^5 x}{5} + C.$$

$$\int\sin^2 x\cos^2 x\,dx = \int\frac{\sin^2 2x}{4}dx = \int\frac{1-\cos 4x}{8}dx = \frac x8 - \frac{\sin 4x}{32} + C.$$

::: drill d12-parita

::: quiz
З чого почати $\int\sin^4 x\cos^2 x\,dx$?
- [ ] $t = \sin x$
- [ ] $t = \cos x$
- [x] формули половинного кута (обидва показники парні)
> За парних показників підстановка залишила б корінь: множника $\cos x\,dx$ у повному вигляді немає.
:::

## Степені тангенса й добутки різних кутів

Ключова тотожність: $1 + \operatorname{tg}^2 x = \frac{1}{\cos^2 x} = (\operatorname{tg} x)'$. З неї
$\int\operatorname{tg}^2 x\,dx = \operatorname{tg} x - x + C$ і
$$\int\operatorname{tg}^3 x\,dx = \int\operatorname{tg} x\,(1 + \operatorname{tg}^2 x)\,dx - \int\operatorname{tg} x\,dx = \frac{\operatorname{tg}^2 x}{2} + \ln|\cos x| + C.$$
Інший шлях ($t = \cos x$) дає $\ln|\cos x| + \frac{1}{2\cos^2 x} + C$ — **те саме** з точністю до сталої, бо
$\frac{1}{2\cos^2 x} = \frac12 + \frac12\operatorname{tg}^2 x$. Різні форми результату правильні, якщо відрізняються на сталу.

**Добутки з різними кутами** перетворюємо на суми:
$$\sin\alpha\cos\beta = \tfrac12\big(\sin(\alpha+\beta) + \sin(\alpha-\beta)\big),\quad
\cos\alpha\cos\beta = \tfrac12\big(\cos(\alpha+\beta) + \cos(\alpha-\beta)\big),\quad
\sin\alpha\sin\beta = \tfrac12\big(\cos(\alpha-\beta) - \cos(\alpha+\beta)\big).$$
$$\int\sin 2x\cos 5x\,dx = \frac12\int(\sin 7x - \sin 3x)\,dx = -\frac{\cos 7x}{14} + \frac{\cos 3x}{6} + C.$$

## Універсальна тригонометрична підстановка

Для $t = \operatorname{tg}\frac x2$ (на $(-\pi, \pi)$) маємо
$$\sin x = \frac{2t}{1+t^2}, \qquad \cos x = \frac{1-t^2}{1+t^2}, \qquad dx = \frac{2\,dt}{1+t^2}.$$
**Кожна** раціональна функція від $\sin x$ і $\cos x$ так перетворюється на раціональну функцію від $t$. Це універсально, але часто
громіздко — застосовуйте її, коли нічого простішого не працює.

<details class="solution" markdown="1">
<summary>Виведення формул</summary>

$\sin x = 2\sin\frac x2\cos\frac x2 = \frac{2\operatorname{tg}\frac x2}{1 + \operatorname{tg}^2\frac x2}$ (ділимо на $1 = \sin^2\frac x2 + \cos^2\frac x2$),
аналогічно $\cos x = \cos^2\frac x2 - \sin^2\frac x2 = \frac{1 - t^2}{1 + t^2}$. З $x = 2\operatorname{arctg} t$ маємо $dx = \frac{2\,dt}{1+t^2}$.

</details>

$$\int\frac{dx}{1+\sin x} = \int\frac{\frac{2\,dt}{1+t^2}}{1 + \frac{2t}{1+t^2}} = \int\frac{2\,dt}{(t+1)^2} = -\frac{2}{1+\operatorname{tg}\frac x2} + C.$$
Альтернатива: домножити на $1 - \sin x$: $\frac{1-\sin x}{\cos^2 x} = \frac{1}{\cos^2 x} - \frac{\sin x}{\cos^2 x}$, тобто $\operatorname{tg} x - \frac{1}{\cos x} + C$.

Якщо підінтегральна функція містить лише **парні степені** $\sin x$, $\cos x$ (або $\operatorname{tg} x$), досить простішої $t = \operatorname{tg} x$:
$\sin^2 x = \frac{t^2}{1+t^2}$, $\cos^2 x = \frac{1}{1+t^2}$, $dx = \frac{dt}{1+t^2}$.

::: drill d12-univerzalna

## Корені з лінійних виразів

Якщо підінтегральна функція містить $\sqrt[n]{ax+b}$, покладемо $t = \sqrt[n]{ax+b}$. Тоді $x = \frac{t^n - b}{a}$, $dx = \frac na t^{n-1}dt$, і виникає
раціональна функція від $t$.

**Кілька коренів з одного виразу:** для $\sqrt[m]{x}$ і $\sqrt[n]{x}$ беремо $t = \sqrt[k]{x}$ з $k = \mathrm{НСК}(m, n)$ —
усі корені стають цілими степенями $t$. Напр. $\sqrt x$, $\sqrt[3]x$, $\sqrt[4]x$ → $k = 12$, $x = t^{12}$, $dx = 12t^{11}dt$.

<details class="solution" markdown="1">
<summary>Приклад з лекції: $\int\frac{\sqrt[4]{x}}{\sqrt[3]{x} + \sqrt{x}}\,dx$</summary>

$t = \sqrt[12]{x}$: $\sqrt[4]x = t^3$, $\sqrt[3]x = t^4$, $\sqrt x = t^6$, $dx = 12t^{11}dt$:
$$I = \int\frac{t^3\cdot 12t^{11}}{t^4 + t^6}dt = 12\int\frac{t^{10}}{1+t^2}dt.$$
Ділення: $\frac{t^{10}}{1+t^2} = t^8 - t^6 + t^4 - t^2 + 1 - \frac{1}{1+t^2}$, тому
$$I = 12\left(\frac{t^9}{9} - \frac{t^7}{7} + \frac{t^5}{5} - \frac{t^3}{3} + t - \operatorname{arctg} t\right) + C, \quad t = \sqrt[12]{x}.$$

</details>

::: drill d12-nsn

> **Тип задачі 3 на контрольній:** $\int\frac{\sqrt[6]{x}}{x\left(1 + \sqrt[3]{x}\right)}dx$ — тут $t = \sqrt[6]{x}$, $x = t^6$,
> $\sqrt[3]{x} = t^2$, і інтеграл спрощується до $\int\frac{6\,dt}{1+t^2}$. Див. урок *Контрольна 2*.

Дробово-лінійна функція $\sqrt[n]{\frac{ax+b}{cx+d}}$: покладемо $t^n = \frac{ax+b}{cx+d}$, **спершу виразимо** $x = \frac{b - dt^n}{ct^n - a}$
і лише потім диференціюємо.

## Корені з квадратних виразів

Вираз під коренем **зводимо до повного квадрата**; виходить один із трьох видів:

| вигляд | підстановка | чому |
|---|---|---|
| $\sqrt{a^2 - u^2}$ | $u = a\sin t$ | $a^2 - a^2\sin^2 t = a^2\cos^2 t$ |
| $\sqrt{a^2 + u^2}$ | $u = a\operatorname{tg} t$ | $1 + \operatorname{tg}^2 t = \frac{1}{\cos^2 t}$ |
| $\sqrt{u^2 - a^2}$ | $u = \frac{a}{\cos t}$ | $\frac{1}{\cos^2 t} - 1 = \operatorname{tg}^2 t$ |

> $\sqrt{\cos^2 t} = |\cos t|$. Модуль прибираємо лише тоді, коли обрали інтервал, де знаємо знак
> (для $u = a\sin t$ беремо $t \in (-\frac\pi2, \frac\pi2)$, де $\cos t > 0$).

<details class="solution" markdown="1">
<summary>Приклад: $\int\frac{(x-1)^2}{\sqrt{8+2x-x^2}}\,dx$</summary>

Повний квадрат: $8 + 2x - x^2 = 9 - (x-1)^2$; $u = x - 1$: $I = \int\frac{u^2}{\sqrt{9-u^2}}du$.
Тепер $u = 3\sin t$, $du = 3\cos t\,dt$, $\sqrt{9-u^2} = 3\cos t$:
$$I = 9\int\sin^2 t\,dt = \frac92 t - \frac94\sin 2t + C.$$
Назад: $t = \arcsin\frac u3$, $\sin 2t = 2\sin t\cos t = \frac{2u\sqrt{9-u^2}}{9}$:
$$I = \frac92\arcsin\frac{x-1}{3} - \frac{x-1}{2}\sqrt{8+2x-x^2} + C.$$

</details>

Для $\sqrt{x^2+4}$ (підстановка $x = 2\operatorname{tg} t$) виходить $\int\sqrt{x^2+4}\,dx = \frac x2\sqrt{x^2+4} + 2\ln\left|x + \sqrt{x^2+4}\right| + C$.
Альтернатива — **підстановки Ейлера** ($\sqrt{ax^2+bx+c} = \sqrt a\,x + t$ для $a > 0$), які ведуть одразу до раціональної функції.

## Трансцендентні та комбіновані інтеграли

Єдиного способу немає; типова послідовність — **перетворення → підстановка → частинами → розклад на дроби**:

- експонента зі складеним показником → підстановка ($\int x^3e^{-x^4}dx = -\frac14e^{-x^4} + C$);
- логарифм або обернена тригонометрична функція → частинами;
- залишок — алгебраїчна частка → ділення або елементарні дроби.

Суму розбиваємо на окремі інтеграли — напр. $\int\frac{2x - \arcsin x}{\sqrt{1-x^2}}dx$:
$\int\frac{2x}{\sqrt{1-x^2}}dx = -2\sqrt{1-x^2}$ (підстановка $t = 1 - x^2$) і $\int\frac{\arcsin x}{\sqrt{1-x^2}}dx = \frac{\arcsin^2 x}{2}$ ($t = \arcsin x$).

::: quiz
Яка підстановка підходить для $\int\frac{e^x}{1+e^{2x}}\,dx$?
- [x] $t = e^x$
- [ ] $t = \operatorname{tg}\frac x2$
- [ ] частинами
> $dt = e^x dx$ і $e^{2x} = t^2$: $\int\frac{dt}{1+t^2} = \operatorname{arctg} e^x + C$.
:::

## Як обрати метод

1. Чи можна спростити підінтегральну функцію або розкласти її на суму?
2. Чи відповідає вона основній формулі?
3. Чи містить внутрішню функцію разом з її похідною? → підстановка.
4. Чи вона раціональна? → ділення та елементарні дроби.
5. Чи вона тригонометрична? → парність, тотожності, формули добутку, $\operatorname{tg}\frac x2$.
6. Чи містить корінь? → раціоналізувати ($t = \sqrt[k]{\dots}$) або виділити повний квадрат.
7. Чи містить $\ln$ або обернену тригонометричну функцію? → частинами.

| помилка | перевірка |
|---|---|
| неправильно врахована парність у $\sin^m x\cos^n x$ | який показник непарний? |
| знак у формулі добутку | перевірити на простому куті |
| забуте $dx = \frac{2\,dt}{1+t^2}$ | чи переписав я й диференціал? |
| неправильний спільний показник коренів | чи взяв я НСК? |
| $\sqrt{\cos^2 t} = \cos t$ без умови | на якому інтервалі $\cos t > 0$? |
| передчасна зворотна підстановка | чи інтеграл спершу повністю розв'язаний у $t$? |

Деякі інтеграли ($\int e^{-x^2}dx$, $\int\frac{\sin x}{x}dx$, $\int\frac{dx}{\ln x}$) не мають елементарної первісної —
розпізнавати межі методів теж є частиною інтегрального числення.

<div class="tip" markdown="1">
**Головна думка:** інтегрування — не вгадування, а розпізнавання структури, зведення до відомого типу й перевірка диференціюванням.
</div>
