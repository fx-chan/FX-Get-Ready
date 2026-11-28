### Príklad 1
$x^2 + 2x + 2$ má $D = -4 < 0$, je ireducibilný:
$$2x^2+3x+3 = A(x^2+2x+2) + (Bx+C)(x+1).$$
$x = -1$: $2 = A$. Pri $x^2$: $A + B = 2$, teda $B = 0$; absolútny člen: $2A + C = 3$, teda $C = -1$.
Doplnenie na štvorec $x^2 + 2x + 2 = (x+1)^2 + 1$:
$$\int\left(\frac{2}{x+1} - \frac{1}{(x+1)^2+1}\right)dx = 2\ln|x+1| - \operatorname{arctg}(x+1) + C.$$

### Príklad 2
$u = 2x - 1$, $v' = e^{-x}$, $u' = 2$, $v = -e^{-x}$:
$$\int(2x-1)e^{-x}dx = -(2x-1)e^{-x} + 2\int e^{-x}dx = -(2x-1)e^{-x} - 2e^{-x} = -e^{-x}(2x+1) + C.$$

### Príklad 3
$t = \sqrt[3]{x}$, $x = t^3$, $dx = 3t^2dt$, $\sqrt[3]{x^2} = t^2$:
$$\int\frac{t}{t^3(1+t^2)}\,3t^2\,dt = 3\int\frac{dt}{1+t^2} = 3\operatorname{arctg} t = 3\operatorname{arctg}\sqrt[3]{x} + C.$$
