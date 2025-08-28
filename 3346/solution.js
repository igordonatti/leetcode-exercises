function sortMatrixByDiagonals(grid) {
  if (!grid || grid.length === 0) {
    return grid;
  }   

  const n = grid.length;
  // Usaremos um objeto (mapa) para agrupar os números por diagonal.
  // A chave será a diferença 'linha - coluna'.
  const diagonals = {};

  // Passo 1: Extrair todos os elementos e agrupá-los por diagonal.
  for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
          const key = r - c;
          if (!diagonals[key]) {
              diagonals[key] = [];
          }
          diagonals[key].push(grid[r][c]);
      }
  }

  // Passo 2: Ordenar cada diagonal de acordo com as regras.
  for (const key in diagonals) {
      const diagonalKey = parseInt(key, 10);
      
      // Triângulo inferior-esquerdo e diagonal principal (key >= 0)
      // Ordenar em ordem não crescente (decrescente).
      if (diagonalKey >= 0) {
          diagonals[key].sort((a, b) => b - a);
      } 
      // Triângulo superior-direito (key < 0)
      // Ordenar em ordem não decrescente (crescente).
      else {
          diagonals[key].sort((a, b) => a - b);
      }
  }

  // Passo 3: Colocar os elementos ordenados de volta na matriz.
  // Percorremos a matriz na mesma ordem que extraímos, então podemos
  // usar .shift() para pegar o próximo elemento correto da diagonal.
  for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
          const key = r - c;
          grid[r][c] = diagonals[key].shift();
      }
  }

  return grid;
}

console.log(sortMatrixByDiagonals([[1,7,3],[9,8,2],[4,5,6]]))