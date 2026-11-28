### Príklad 1
Stupeň čitateľa (3) ≥ stupeň menovateľa (2), preto najprv delíme:
$$x^3+2x^2+x+5 = (x+1)(x^2+x-2) + (2x+7).$$
Podiel je $x + 1$, zvyšok $r(x) = 2x + 7$. Menovateľ $x^2 + x - 2 = (x-1)(x+2)$:
$$\frac{2x+7}{(x-1)(x+2)} = \frac{A}{x-1} + \frac{B}{x+2}, \qquad 2x + 7 = A(x+2) + B(x-1).$$
$x = 1$: $9 = 3A$, $A = 3$; $\;x = -2$: $3 = -3B$, $B = -1$.
$$\int\left(x + 1 + \frac{3}{x-1} - \frac{1}{x+2}\right)dx = \frac{x^2}{2} + x + 3\ln|x-1| - \ln|x+2| + C.$$

### Príklad 2
Logaritmus derivujeme: $u = \ln x$, $v' = x + 1$, $u' = \frac1x$, $v = \frac{x^2}{2} + x$:
$$\int(x+1)\ln x\,dx = \left(\frac{x^2}{2} + x\right)\ln x - \int\left(\frac x2 + 1\right)dx = \left(\frac{x^2}{2} + x\right)\ln x - \frac{x^2}{4} - x + C.$$

### Príklad 3
$t = \sqrt[3]{x}$, $x = t^3$, $dx = 3t^2dt$:
$$\int\frac{3t^2}{t^3(1+t)}dt = 3\int\frac{dt}{t(1+t)} = 3\int\left(\frac1t - \frac{1}{1+t}\right)dt = 3\ln|t| - 3\ln|1+t|.$$
Keďže $3\ln\sqrt[3]{x} = \ln x$: $\;\ln x - 3\ln\left(1 + \sqrt[3]{x}\right) + C$.
