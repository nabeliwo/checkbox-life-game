import { FC } from "react"
import { MAX_SIZE, MIN_SIZE } from "../constants/config"
import styles from "./GridSizeControl.module.css"

type Props = {
  rows: number
  cols: number
  isLocked: boolean
  onChangeRange: (v: number, type: 'row' | 'col') => void
  onChangeIsLocked: (checked: boolean) => void
}

export const GridSizeControl: FC<Props> = ({ rows, cols, isLocked, onChangeRange, onChangeIsLocked }) => {
  return (
    <div className={styles.container}>
      <div className={styles.control}>
        <span className={styles.label}>行:</span>
        <input
          name="row"
          type="range"
          className={styles.slider}
          min={MIN_SIZE}
          max={MAX_SIZE}
          value={rows}
          onChange={(e) => onChangeRange(Number(e.target.value), 'row')}
        />
        <span className={styles.value}>{rows}</span>
      </div>

      <div className={styles.control}>
        <span className={styles.label}>列:</span>
        <input
          name="col"
          type="range"
          className={styles.slider}
          min={MIN_SIZE}
          max={MAX_SIZE}
          value={cols}
          onChange={(e) => onChangeRange(Number(e.target.value), 'col')}
        />
        <span className={styles.value}>{cols}</span>
      </div>

      <label className={styles.lockControl}>
        <input
          name="is_locked"
          type="checkbox"
          className={styles.checkbox}
          checked={isLocked}
          onChange={(e) => onChangeIsLocked(e.target.checked)}
        />
        <span className={styles.lockLabel}>
          <span className={styles.icon}>🔗</span>
          連動する
        </span>
      </label>
    </div>
  )
}
