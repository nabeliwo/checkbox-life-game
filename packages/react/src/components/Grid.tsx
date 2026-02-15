import { FC } from "react"
import { Cell } from "./Cell"

type Props = {
  cells: boolean[][]
  onToggleCell: (row: number, col: number) => void
}

export const Grid: FC<Props> = ({ cells, onToggleCell }) => (
  <div>
    {cells.map((row, r) => (
      <div key={r}>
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
