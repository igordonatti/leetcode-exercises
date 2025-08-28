### Destrinchando o problema
- A matriz é uma matriz de tamanho quadrático, logo possui mesma quantidade de linhas e colunas.
- 1º Regra: Os numeros da diagonal principal para baixo (canto esquerdo/inferior) precisam ser ordenados em ordem decrescente.
- 2º Regra: Os numeros da diagonal principal para cima (canto superior/direito) precisam ser ordenados em ordem crescente.
- A diagonal principal segue a mesma regra da 1º regra. 
- O output é o mesmo array de grids que foram enviados como input, dessa vez ja organizado

### Solucionando
- A diagonal principal é sempre onde i=j
- Organizar a 1º regra: percorrer em 
- Se j é menor que a metade do tamanho do array (array.length / 2) ou igual