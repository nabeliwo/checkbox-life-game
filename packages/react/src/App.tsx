import { Grid } from "./components/Grid"
import { GridSizeControl } from "./components/GridSizeControl"
import { useCells } from "./hooks/useCells"
import { useGridSize } from "./hooks/useGridSize"

export const App = () => {
  const gridSize = useGridSize()
  const { cells, toggleCell } = useCells({
    rows: gridSize.rows,
    cols: gridSize.cols,
  })

  return (
    <div>
      <h1>Checkbox Life Game</h1>

      <GridSizeControl
        rows={gridSize.rows}
        cols={gridSize.cols}
        isLocked={gridSize.isLocked}
        onChangeRange={gridSize.changeRange}
        onChangeIsLocked={gridSize.changeIsLocked}
      />

      <Grid cells={cells} onToggleCell={toggleCell} />
    </div>
  )
}
