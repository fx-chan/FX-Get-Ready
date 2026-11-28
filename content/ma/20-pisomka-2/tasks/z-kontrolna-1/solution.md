### Príklad 1
Menovateľ $x^3 + x = x(x^2+1)$, kvadratický faktor je ireducibilný ($D = -4 < 0$). Rozklad
$$\frac{x^2+5x+2}{x(x^2+1)} = \frac{A}{x} + \frac{Bx+C}{x^2+1}, \qquad x^2+5x+2 = A(x^2+1) + (Bx+C)x.$$
Dosadenie $x = 0$: $A = 2$. Porovnanie koeficientov: pri $x^2$ je $A + B = 1$, teda $B = -1$; pri $x$ je $C = 5$.
$$\int\left(\frac2x - \frac{x}{x^2+1} + \frac{5}{x^2+1}\right)dx = 2\ln|x| - \frac12\ln(x^2+1) + 5\operatorname{arctg} x + C.$$

### Príklad 2
Polynóm × exponenciála: $u = x^2$, $v' = e^{-x}$, $u' = 2x$, $v = -e^{-x}$:
$$\int x^2e^{-x}dx = -x^2e^{-x} + 2\int xe^{-x}dx.$$
Druhé per partes ($u = x$, $v' = e^{-x}$): $\int xe^{-x}dx = -xe^{-x} - e^{-x}$. Spolu
$$\int x^2e^{-x}dx = -e^{-x}\left(x^2 + 2x + 2\right) + C.$$

### Príklad 3
Odmocniny $\sqrt{x} = x^{2/4}$ a $\sqrt[4]{x}$, $\mathrm{NSN}(2, 4) = 4$: $t = \sqrt[4]{x}$, $x = t^4$, $dx = 4t^3dt$.
$$\int\frac{4t^3}{t^2 + t}dt = 4\int\frac{t^2}{t+1}dt = 4\int\left(t - 1 + \frac{1}{t+1}\right)dt = 2t^2 - 4t + 4\ln(1+t).$$
Späť k $x$: $2\sqrt{x} - 4\sqrt[4]{x} + 4\ln\left(1 + \sqrt[4]{x}\right) + C$.
