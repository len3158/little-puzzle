/**
 * Hidden-object puzzle grid.
 *
 * Overlays an invisible rows x cols grid of clickable cells on top of the
 * puzzle image. Clicking a "hit" cell sends the player to the win page,
 * any other cell sends them to the miss page.
 *
 * Configuration lives in data-* attributes on the .puzzle element:
 *   data-rows / data-cols  grid size
 *   data-hits              "row,col;row,col"  (0-indexed cells that count as found)
 *   data-win / data-miss   pages to navigate to
 */
document.querySelectorAll(".puzzle").forEach((puzzle) => {
  const rows = Number(puzzle.dataset.rows);
  const cols = Number(puzzle.dataset.cols);
  const hits = new Set(puzzle.dataset.hits.split(";").map((s) => s.trim()));

  const grid = document.createElement("div");
  grid.className = "puzzle-grid";
  grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "puzzle-cell";
      cell.setAttribute("aria-label", `Row ${r + 1}, column ${c + 1}`);
      const target = hits.has(`${r},${c}`) ? puzzle.dataset.win : puzzle.dataset.miss;
      cell.addEventListener("click", () => (window.location.href = target));
      grid.appendChild(cell);
    }
  }
  puzzle.appendChild(grid);
});
