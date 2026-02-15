import { useState } from "react"
import { DEFAULT_SIZE } from "../../constants/config"

export const useGridSize = () => {
  const [rows, setRows] = useState(DEFAULT_SIZE)
  const [cols, setCols] = useState(DEFAULT_SIZE)
  const [isLocked, setIsLocked] = useState(true)

  const handleChangeRange = (v: number, type: 'row' | 'col') => {
    if (isLocked) {
      setRows(v)
      setCols(v)
    } else {
      type === 'row' ? setRows(v) : setCols(v)
    }
  }

  const handleChangeIsLocked = (checked: boolean) => {
    setIsLocked(checked)

    if (checked) {
      setCols(rows)
    }
  }

  return {
    rows,
    cols,
    isLocked,
    changeRange: handleChangeRange,
    changeIsLocked: handleChangeIsLocked,
  }
}
