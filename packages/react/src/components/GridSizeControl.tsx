import { FC } from "react"
import { MAX_SIZE, MIN_SIZE } from "../constants/config"

type Props = {
  rows: number
  cols: number
  isLocked: boolean
  onChangeRange: (v: number, type: 'row' | 'col') => void
  onChangeIsLocked: (checked: boolean) => void
}

export const GridSizeControl: FC<Props> = ({ rows, cols, isLocked, onChangeRange, onChangeIsLocked }) => {
  return (
    <>
      <div>
        <span>行:</span>
        <input name="row" type="range" min={MIN_SIZE} max={MAX_SIZE} value={rows} onChange={(e) => onChangeRange(Number(e.target.value), 'row')} />
        <span>{rows}</span>
      </div>


      <div>
        <span>列:</span>
        <input name="col" type="range" min={MIN_SIZE} max={MAX_SIZE} value={cols} onChange={(e) => onChangeRange(Number(e.target.value), 'col')} />
        <span>{cols}</span>
      </div>

      <label>
        <input name="is_locked" type="checkbox" checked={isLocked} onChange={(e) => onChangeIsLocked(e.target.checked)} />
        <span>連動する</span>
      </label>
    </>
  )
}
