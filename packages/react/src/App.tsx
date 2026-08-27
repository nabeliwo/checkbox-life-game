import { Grid } from "./components/Grid"
import { GridSizeControl } from "./components/GridSizeControl"
import { useCells } from "./hooks/useCells"
import { useGridSize } from "./hooks/useGridSize"
import styles from "./App.module.css"

export const App = () => {
  const gridSize = useGridSize()
  const { cells, toggleCell } = useCells({
    rows: gridSize.rows,
    cols: gridSize.cols,
  })

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Checkbox Life Game</h1>

      <div className={styles.controls}>
        <GridSizeControl
          rows={gridSize.rows}
          cols={gridSize.cols}
          isLocked={gridSize.isLocked}
          onChangeRange={gridSize.changeRange}
          onChangeIsLocked={gridSize.changeIsLocked}
        />
      </div>

      <div className={styles.gridWrapper}>
        <Grid cells={cells} onToggleCell={toggleCell} />
      </div>
    </div>
  )
}
