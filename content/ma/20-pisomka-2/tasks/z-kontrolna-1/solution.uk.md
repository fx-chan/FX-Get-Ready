### Приклад 1
Знаменник $x^3 + x = x(x^2+1)$, квадратний множник незвідний ($D = -4 < 0$). Розклад
$$\frac{x^2+5x+2}{x(x^2+1)} = \frac{A}{x} + \frac{Bx+C}{x^2+1}, \qquad x^2+5x+2 = A(x^2+1) + (Bx+C)x.$$
Підставляємо $x = 0$: $A = 2$. Порівнюємо коефіцієнти: при $x^2$ маємо $A + B = 1$, тобто $B = -1$; при $x$ маємо $C = 5$.
$$\int\left(\frac2x - \frac{x}{x^2+1} + \frac{5}{x^2+1}\right)dx = 2\ln|x| - \frac12\ln(x^2+1) + 5\operatorname{arctg} x + C.$$

### Приклад 2
Многочлен × експонента: $u = x^2$, $v' = e^{-x}$, $u' = 2x$, $v = -e^{-x}$:
$$\int x^2e^{-x}dx = -x^2e^{-x} + 2\int xe^{-x}dx.$$
Друге інтегрування частинами ($u = x$, $v' = e^{-x}$): $\int xe^{-x}dx = -xe^{-x} - e^{-x}$. Разом
$$\int x^2e^{-x}dx = -e^{-x}\left(x^2 + 2x + 2\right) + C.$$

### Приклад 3
Корені $\sqrt{x} = x^{2/4}$ і $\sqrt[4]{x}$, $\mathrm{НСК}(2, 4) = 4$: $t = \sqrt[4]{x}$, $x = t^4$, $dx = 4t^3dt$.
$$\int\frac{4t^3}{t^2 + t}dt = 4\int\frac{t^2}{t+1}dt = 4\int\left(t - 1 + \frac{1}{t+1}\right)dt = 2t^2 - 4t + 4\ln(1+t).$$
Назад до $x$: $2\sqrt{x} - 4\sqrt[4]{x} + 4\ln\left(1 + \sqrt[4]{x}\right) + C$.
