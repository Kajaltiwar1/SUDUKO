// ✅ Add event listener to all inputs
let inputs = document.querySelectorAll("#sudoku input");
inputs.forEach(input => {
  input.addEventListener("input", validateSudoku);
});

function validateSudoku() {
  let cells = document.querySelectorAll("#sudoku input");
  cells.forEach(c => c.classList.remove("error")); // reset errors

  cells.forEach(cell => {
    let val = cell.value;
    if (!/^[1-9]$/.test(val)) {
      cell.value = ""; // only numbers 1-9 allowed
      return;
    }

    let r = parseInt(cell.dataset.row);
    let c = parseInt(cell.dataset.col);

    // Row check
    for (let col = 0; col < 9; col++) {
      if (col !== c) {
        let other = document.querySelector(`#sudoku input[data-row='${r}'][data-col='${col}']`);
        if (other.value === val) {
          cell.classList.add("error");
          other.classList.add("error");
        }
      }
    }

    // Column check
    for (let row = 0; row < 9; row++) {
      if (row !== r) {
        let other = document.querySelector(`#sudoku input[data-row='${row}'][data-col='${c}']`);
        if (other.value === val) {
          cell.classList.add("error");
          other.classList.add("error");
        }
      }
    }

    // 3x3 Box check
    let startRow = Math.floor(r / 3) * 3;
    let startCol = Math.floor(c / 3) * 3;
    for (let rr = startRow; rr < startRow + 3; rr++) {
      for (let cc = startCol; cc < startCol + 3; cc++) {
        if (rr !== r || cc !== c) {
          let other = document.querySelector(`#sudoku input[data-row='${rr}'][data-col='${cc}']`);
          if (other.value === val) {
            cell.classList.add("error");
            other.classList.add("error");
          }
        }
      }
    }
  });
}

// ✅ Reset Function
function resetSudoku() {
  let cells = document.querySelectorAll("#sudoku input");
  cells.forEach(c => {
    c.value = "";
    c.classList.remove("error");
  });
}
