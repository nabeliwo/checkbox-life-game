import { FC } from "react"
import { Cell } from "../Cell"
import styles from "./Grid.module.css"

type Props = {
  cells: boolean[][]
  onToggleCell: (row: number, col: number) => void
}

export const Grid: FC<Props> = ({ cells, onToggleCell }) => (
  <div className={styles.grid}>
    {cells.map((row, r) => (
      <div key={r} className={styles.row}>
        {row.map((cell, c) => (
          <Cell
            key={c}
            checked={cell}
            onChange={() => onToggleCell(r, c)}
          />
        ))}
      </div>
    ))}
  </div>
)
