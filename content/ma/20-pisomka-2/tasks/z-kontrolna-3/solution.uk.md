### Приклад 1
$x^3 - x^2 = x^2(x-1)$; двократний множник $x^2$ дає два дроби:
$$\frac{5x^2-3x+2}{x^2(x-1)} = \frac{A}{x} + \frac{B}{x^2} + \frac{C}{x-1}, \qquad 5x^2 - 3x + 2 = Ax(x-1) + B(x-1) + Cx^2.$$
$x = 0$: $2 = -B$, $B = -2$; $\;x = 1$: $4 = C$; при $x^2$: $A + C = 5$, $A = 1$.
$$\int\left(\frac1x - \frac{2}{x^2} + \frac{4}{x-1}\right)dx = \ln|x| + \frac2x + 4\ln|x-1| + C.$$

### Приклад 2
Многочлен диференціюємо: $u = x + 2$, $v' = \sin x$, $u' = 1$, $v = -\cos x$:
$$\int(x+2)\sin x\,dx = -(x+2)\cos x + \int\cos x\,dx = -(x+2)\cos x + \sin x + C.$$

### Приклад 3
$t = \sqrt{x}$, $x = t^2$, $dx = 2t\,dt$:
$$\int\frac{t}{t^2+4}\,2t\,dt = 2\int\frac{t^2}{t^2+4}dt = 2\int\left(1 - \frac{4}{t^2+4}\right)dt = 2t - 4\operatorname{arctg}\frac t2.$$
Результат: $2\sqrt{x} - 4\operatorname{arctg}\frac{\sqrt{x}}{2} + C$.
