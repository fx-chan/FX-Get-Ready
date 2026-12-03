Druhá písomka 2025/26, úloha 1. Metódou LU rozkladu nájdite riešenie sústavy rovníc $\mathbf{A}\mathbf{x} = \mathbf{b}$. Následne vypočítajte pomocou známeho LU rozkladu determinant matice $\det(\mathbf{A})$.

$$\begin{aligned} 3x_1 - 2x_2 + x_3 &= -2 \ 6x_1 - 5x_2 + 5x_3 &= -9 \ 6x_1 - 7x_2 + 13x_3 &= -21 \end{aligned}$$

Použite **Doolittle** (jednotky na diagonále $\mathbf{L}$): najprv $\mathbf{L}\mathbf{y} = \mathbf{b}$ dopredu, potom $\mathbf{U}\mathbf{x} = \mathbf{y}$ odzadu. Determinant je súčin diagonály $\mathbf{U}$.
