## Що буде на контрольній

**Другий проміжний тест з MA 1** має 4 групи (A, B, C, D), і в кожній **три невизначені інтеграли**, разом 20 балів:

| приклад | бали | тип | урок |
|---|---|---|---|
| 1 | 8 | **раціональна функція** — ділення, розклад знаменника, елементарні дроби, $\ln$ і $\operatorname{arctg}$ | 11 |
| 2 | 5–6 | **інтегрування частинами** — $\ln(\dots)$, $\operatorname{arctg}$, многочлен × $\cos$ | 10 |
| 3 | 6–7 | **підстановка** — корені $\sqrt[k]{x}$ або $\arcsin$/$\operatorname{arctg}$ разом із похідною в підінтегральній функції | 10, 12 |

<div class="tip" markdown="1">
**Три інтеграли:** (1) раціональна функція — 8 балів, (2) частинами — 5–6 балів, (3) підстановка з коренями — 6–7 балів.
Бали ставлять за **хід розв'язання**: розклад, систему для коефіцієнтів, вибір $u$, $v'$ і підстановку пишіть явно.
Результат завжди перевіряйте диференціюванням (на чернетці).
</div>

**Як готуватися (порядок):**

1. Пройдіть цей урок: шаблони для трьох типів і розв'язки груп A–D (спершу розв'язуйте самі, а вже потім розгортайте).
2. Розв'яжіть задачі **Група A–D** праворуч — відповідь перевіряється автоматично (досить результату, будь-якого вигляду, що відрізняється на сталу).
3. Тренування 1–3 відпрацьовують кожен тип окремо (8–9 інтегралів).
4. Пробні контрольні **E** і **F** розв'язуйте на час: 45 хвилин, папір, без конспекту.
5. Наостанок напишіть **контрольну роботу** (унизу сторінки): 45 хвилин, час іде на сервері, результат і розв'язок побачите лише після здачі.

::: drill d20-plan

## Тип 1: раціональна функція (8 б)

**Шаблон:**

1. $\deg P \ge \deg Q$? → **ділити** (група B).
2. **Розкласти знаменник:** винести $x$ ($x^3 + 4x = x(x^2+4)$), згрупувати ($x^3 + 2x^2 - x - 2 = (x+2)(x+1)(x-1)$),
   розпізнати квадрат ($x^2 - 2x + 1 = (x-1)^2$), дискримінант.
3. **Вигляд розкладу** — кратний множник дає всі степені, над $x^2 + a^2$ стоїть $Bx + C$.
4. **Коефіцієнти:** підставити корені; решту — порівнянням при $x^2$ (або $x^0$).
5. **Інтегрувати:** $\frac{A}{x-a} \to A\ln|x-a|$, $\;\frac{C}{(x-a)^2} \to -\frac{C}{x-a}$, $\;\frac{Bx}{x^2+a^2} \to \frac B2\ln(x^2+a^2)$,
   $\;\frac{C}{x^2+a^2} \to \frac Ca\operatorname{arctg}\frac xa$.
6. **Перевірка** (хоча б подумки): чи дає сума дробів початковий чисельник?

::: drill d20-rozklad

<details class="solution" markdown="1">
<summary>Група A, приклад 1: $\int\frac{3x^2-x+4}{x^3+4x}\,dx$</summary>

Знаменник $x^3 + 4x = x(x^2+4)$, $x^2 + 4$ незвідний. Розклад:
$$\frac{3x^2-x+4}{x(x^2+4)} = \frac Ax + \frac{Bx+C}{x^2+4} \;\Rightarrow\; 3x^2 - x + 4 = A(x^2+4) + x(Bx+C) = (A+B)x^2 + Cx + 4A.$$
Порівняння: $4A = 4$, $C = -1$, $A + B = 3$ ⇒ $A = 1$, $B = 2$, $C = -1$.
$$\int\left(\frac1x + \frac{2x}{x^2+4} - \frac{1}{x^2+4}\right)dx = \ln|x| + \ln(x^2+4) - \frac12\operatorname{arctg}\frac x2 + C.$$

</details>

<details class="solution" markdown="1">
<summary>Група B, приклад 1: $\int\frac{x^3-2x^2-5x}{x^2-2x-8}\,dx$</summary>

**Ділення** (степінь 3 ≥ 2): $x^3 - 2x^2 - 5x = x(x^2 - 2x - 8) + 3x$, тобто підінтегральна функція дорівнює $x + \dfrac{3x}{x^2-2x-8}$.

**Розклад:** $x^2 - 2x - 8 = (x-4)(x+2)$; $\;3x = A(x+2) + B(x-4)$. $x = 4$: $12 = 6A$, $A = 2$; $\;x = -2$: $-6 = -6B$, $B = 1$.
$$\int\left(x + \frac{2}{x-4} + \frac{1}{x+2}\right)dx = \frac{x^2}{2} + 2\ln|x-4| + \ln|x+2| + C.$$

</details>

<details class="solution" markdown="1">
<summary>Група C, приклад 1: $\int\frac{-8x-10}{x^3+2x^2-x-2}\,dx$</summary>

Виносимо $-2$: $\;-8x - 10 = -2(4x + 5)$. Знаменник групуванням: $x^2(x+2) - (x+2) = (x+2)(x-1)(x+1)$.
$$\frac{4x+5}{(x+2)(x+1)(x-1)} = \frac{A}{x+2} + \frac{B}{x+1} + \frac{C}{x-1},$$
$$4x + 5 = A(x+1)(x-1) + B(x+2)(x-1) + C(x+2)(x+1).$$
$x = -2$: $-3 = 3A$, $A = -1$; $\;x = -1$: $1 = -2B$, $B = -\frac12$; $\;x = 1$: $9 = 6C$, $C = \frac32$.
$$-2\left(-\ln|x+2| - \frac12\ln|x+1| + \frac32\ln|x-1|\right) = 2\ln|x+2| + \ln|x+1| - 3\ln|x-1| + C.$$
**Увага:** не забудьте помножити на винесене $-2$ **усі** доданки.

</details>

<details class="solution" markdown="1">
<summary>Група D, приклад 1: $\int\frac{3x^2-5x+1}{x^3-2x^2+x}\,dx$</summary>

$x^3 - 2x^2 + x = x(x-1)^2$ — **кратний** множник:
$$\frac{3x^2-5x+1}{x(x-1)^2} = \frac Ax + \frac{B}{x-1} + \frac{C}{(x-1)^2},\quad 3x^2 - 5x + 1 = A(x-1)^2 + Bx(x-1) + Cx.$$
$x = 0$: $A = 1$; $\;x = 1$: $C = -1$; при $x^2$: $A + B = 3$, $B = 2$.
$$\int\left(\frac1x + \frac{2}{x-1} - \frac{1}{(x-1)^2}\right)dx = \ln|x| + 2\ln|x-1| + \frac{1}{x-1} + C.$$

</details>

## Тип 2: інтегрування частинами (5–6 б)

**Шаблон:** $\int u v' = uv - \int u'v$; запишіть вибір у «табличку» $\left|\begin{matrix}u & u'\\ v' & v\end{matrix}\right|$.

- $\ln(\dots)$, $\operatorname{arctg}$, $\arcsin$ → $u$ = ця функція, $v'$ = многочлен або **1**;
- многочлен × $\cos$/$\sin$/$e^{ax}$ → $u$ = многочлен;
- інтеграл, що залишився, зазвичай раціональний: $\frac{x^2}{x^2+1} = 1 - \frac{1}{x^2+1}$ («додай і відніми»).

<details class="solution" markdown="1">
<summary>Група A, приклад 2: $\int\ln(x^2+1)\,dx$</summary>

$$\left|\begin{matrix}u = \ln(x^2+1) & u' = \frac{2x}{x^2+1}\\ v' = 1 & v = x\end{matrix}\right| \Rightarrow
x\ln(x^2+1) - \int\frac{2x^2}{x^2+1}dx = x\ln(x^2+1) - \int\left(2 - \frac{2}{x^2+1}\right)dx$$
$$= x\ln(x^2+1) - 2x + 2\operatorname{arctg} x + C.$$

</details>

<details class="solution" markdown="1">
<summary>Група B, приклад 2: $\int x\operatorname{arctg} x\,dx$</summary>

$$\left|\begin{matrix}u = \operatorname{arctg} x & u' = \frac{1}{1+x^2}\\ v' = x & v = \frac{x^2}{2}\end{matrix}\right| \Rightarrow
\frac{x^2}{2}\operatorname{arctg} x - \frac12\int\frac{x^2}{1+x^2}dx = \frac{x^2}{2}\operatorname{arctg} x - \frac12\left(x - \operatorname{arctg} x\right) + C$$
$$= \frac{x^2+1}{2}\operatorname{arctg} x - \frac x2 + C.$$

</details>

<details class="solution" markdown="1">
<summary>Група C, приклад 2: $\int x\ln(x^2)\,dx$</summary>

$$\left|\begin{matrix}u = \ln(x^2) & u' = \frac{2x}{x^2} = \frac2x\\ v' = x & v = \frac{x^2}{2}\end{matrix}\right| \Rightarrow
\frac{x^2}{2}\ln(x^2) - \int x\,dx = \frac{x^2}{2}\ln(x^2) - \frac{x^2}{2} + C.$$
(Для $x > 0$ це те саме, що $x^2\ln x - \frac{x^2}{2}$.)

</details>

<details class="solution" markdown="1">
<summary>Група D, приклад 2: $\int(2x+1)\cos(3x)\,dx$</summary>

$$\left|\begin{matrix}u = 2x+1 & u' = 2\\ v' = \cos 3x & v = \frac{\sin 3x}{3}\end{matrix}\right| \Rightarrow
\frac{(2x+1)\sin 3x}{3} - \frac23\int\sin 3x\,dx = \frac{(2x+1)\sin 3x}{3} + \frac{2\cos 3x}{9} + C.$$
Увага: $\int\sin 3x\,dx = -\frac{\cos 3x}{3}$ — два мінуси дають плюс.

</details>

## Тип 3: підстановка (6–7 б)

**Шаблон A — корені з $x$:** якщо трапляються $\sqrt[m]{x}$ і $\sqrt[n]{x}$, покладемо $t = \sqrt[k]{x}$, $k = \mathrm{НСК}(m, n)$:
$x = t^k$, $dx = kt^{k-1}dt$. У задачах контрольної після цього все скорочується до табличного інтеграла:
$$\int\frac{dt}{\sqrt{1-t^2}} = \arcsin t, \qquad \int\frac{dt}{a^2+t^2} = \frac1a\operatorname{arctg}\frac ta.$$

**Шаблон B — функція та її похідна:** $\frac{1}{\sqrt{1-x^2}}$ — похідна $\arcsin x$, $\frac{1}{1+x^2}$ — похідна
$\operatorname{arctg} x$, $\frac1x$ — похідна $\ln x$ → $t$ = ця функція. Якщо в чисельнику сума, **розбийте інтеграл** і кожну частину розв'язуйте окремо.

Підстановку запишіть у рамку: $\left|\begin{matrix}t = \sqrt[6]{x}\\ x = t^6\\ dx = 6t^5\,dt\end{matrix}\right|$.

<details class="solution" markdown="1">
<summary>Група A, приклад 3: $\int\frac{\sqrt[6]{x}}{x\sqrt{1-\sqrt[3]{x}}}\,dx$</summary>

$t = \sqrt[6]{x}$: $x = t^6$, $dx = 6t^5dt$, $\sqrt[3]{x} = t^2$:
$$\int\frac{t\cdot 6t^5}{t^6\sqrt{1-t^2}}dt = 6\int\frac{dt}{\sqrt{1-t^2}} = 6\arcsin t + C = 6\arcsin\sqrt[6]{x} + C.$$

</details>

<details class="solution" markdown="1">
<summary>Група B, приклад 3: $\int\frac{\arcsin^2(x) - 2x}{\sqrt{1-x^2}}\,dx$</summary>

Розбиваємо: $\displaystyle\int\frac{\arcsin^2 x}{\sqrt{1-x^2}}dx - \int\frac{2x}{\sqrt{1-x^2}}dx$.

- перший: $t = \arcsin x$, $dt = \frac{dx}{\sqrt{1-x^2}}$ → $\int t^2dt = \frac{t^3}{3} = \frac{\arcsin^3 x}{3}$;
- другий: $s = 1 - x^2$, $ds = -2x\,dx$ → $\int\frac{-ds}{\sqrt s}$, тобто $-\int\frac{2x}{\sqrt{1-x^2}}dx = +\int s^{-1/2}ds = 2\sqrt{1-x^2}$.

$$\frac{\arcsin^3 x}{3} + 2\sqrt{1-x^2} + C.$$
**Часта помилка:** $\int t^2dt = \frac{t^3}{3}$ — показник **збільшується** до 3 (а не $\frac{\arcsin^2 x}{3}$).

</details>

<details class="solution" markdown="1">
<summary>Група C, приклад 3: $\int\frac{\sqrt[6]{x}}{x\left(1+\sqrt[3]{x}\right)}\,dx$</summary>

$t = \sqrt[6]{x}$, $x = t^6$, $dx = 6t^5dt$, $\sqrt[3]{x} = t^2$:
$$\int\frac{t\cdot 6t^5}{t^6(1+t^2)}dt = 6\int\frac{dt}{1+t^2} = 6\operatorname{arctg}\sqrt[6]{x} + C.$$

</details>

<details class="solution" markdown="1">
<summary>Група D, приклад 3: $\int\frac{\sqrt[4]{x}}{x\left(4+\sqrt{x}\right)}\,dx$</summary>

$t = \sqrt[4]{x}$, $x = t^4$, $dx = 4t^3dt$, $\sqrt x = t^2$:
$$\int\frac{t\cdot 4t^3}{t^4(4+t^2)}dt = 4\int\frac{dt}{4+t^2} = 4\cdot\frac12\operatorname{arctg}\frac t2 = 2\operatorname{arctg}\frac{\sqrt[4]{x}}{2} + C.$$

</details>

::: quiz
Після підстановки $t = \sqrt[4]{x}$ в $\int\frac{\sqrt[4]{x}}{x\sqrt{1-\sqrt{x}}}\,dx$ отримаємо
- [x] $4\int\frac{dt}{\sqrt{1-t^2}}$
- [ ] $4\int\frac{dt}{1+t^2}$
- [ ] $\int\frac{t^3\,dt}{\sqrt{1-t}}$
> $x = t^4$, $dx = 4t^3dt$, $\sqrt x = t^2$: $\frac{t\cdot4t^3}{t^4\sqrt{1-t^2}} = \frac{4}{\sqrt{1-t^2}}$. Результат $4\arcsin\sqrt[4]{x}$ (варіант E).
:::

## Типові помилки

| помилка | як її уникнути |
|---|---|
| забуте ділення при $\deg P \ge \deg Q$ | завжди спершу порівняти степені |
| для кратного множника бракує $\frac{A}{x-a}$ або $\frac{B}{(x-a)^2}$ | кількість коефіцієнтів = степінь знаменника |
| над $x^2 + 4$ лише стала $C$ | завжди $Bx + C$ |
| $\int\frac{dx}{x^2+4} = \operatorname{arctg}\frac x2$ (бракує $\frac12$) | $\frac1a\operatorname{arctg}\frac xa$ |
| винесена стала ($-2$) не помножена на всі доданки | дужка навколо всього результату |
| $\int t^2dt = \frac{t^2}{3}$ | показник $+1$: $\frac{t^3}{3}$ |
| знак у $\int\sin$ | $\int\sin ax = -\frac{\cos ax}{a}$ |
| результат залишено в $t$ | зворотна підстановка $t = \sqrt[6]{x}$ |
| немає $+C$ або модуля в $\ln|x-a|$ | останній рядок завжди перевірити |

<div class="tip" markdown="1">
**Перед здачею:** 1) кожен інтеграл має $+C$; 2) усі $\ln$ мають модуль (крім $\ln(x^2+a^2)$);
3) після підстановки ви повернулися до $x$; 4) хоча б один результат продиференціювали на чернетці;
5) у задачі 1 видно систему для коефіцієнтів — бали за неї ви отримаєте, навіть якщо наприкінці помилитеся в обчисленнях.
</div>

## Результати пробних контрольних

<details class="solution" markdown="1">
<summary>Варіант E — результати (спершу розв'яжіть самі!)</summary>

1. $3\ln|x| - \frac12\ln(x^2+4) + \frac12\operatorname{arctg}\frac x2 + C$ (розклад $A = 3$, $B = -1$, $C = 1$);
2. $\frac{x^3}{3}\operatorname{arctg} x - \frac{x^2}{6} + \frac16\ln(1+x^2) + C$ (ділення $\frac{x^3}{1+x^2} = x - \frac{x}{1+x^2}$);
3. $4\arcsin\sqrt[4]{x} + C$.

</details>

<details class="solution" markdown="1">
<summary>Варіант F — результати</summary>

1. ділення: $x + \frac{-3x+1}{(x-1)(x+2)}$; результат $\frac{x^2}{2} - \frac23\ln|x-1| - \frac73\ln|x+2| + C$;
2. $\left(\frac34 - \frac x2\right)e^{2x} + C$ ($u = 1 - x$);
3. $t = \ln x$: $\int\frac{t^2+1}{t^2+4}dt = \int\left(1 - \frac{3}{t^2+4}\right)dt$, результат $\ln x - \frac32\operatorname{arctg}\frac{\ln x}{2} + C$.

</details>

## Контрольна робота на час

Наприкінці блоку є **чотири варіанти контрольної роботи** точно у форматі контрольної: три інтеграли, 8 + 6 + 6 = 20 балів, **45 хвилин**.

- завдання з'являється лише після запуску, час іде на сервері (оновлення сторінки його не зупиняє), через 45 хвилин робота здається сама;
- кожен приклад має й **проміжні кроки** (коефіцієнти розкладу, вибір $u$ і $v'$, вибір підстановки) — бали за приклад діляться
  між його частинами, тож за правильний розклад ви отримаєте бали навіть із помилкою на останньому кроці, як на справжній контрольній;
- після здачі побачите бали за кожен приклад і повний розв'язок крок за кроком; варіант можна пройти ще раз.

Порада: варіант 1 — одразу після уроку, варіант 2 — після тренувань 1–3, варіанти 3 і 4 — за день до контрольної.
