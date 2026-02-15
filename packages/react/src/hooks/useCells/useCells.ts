import { useEffect, useState } from 'react'

type Params = {
  rows: number,
  cols: number,
}

export const useCells = ({ rows, cols }: Params) => {
  const [cells, setCells] = useState(
    initCells(rows, cols)
  )

  const toggleCell = (targetRow: number, targetCol: number) => {
    setCells((prev) => prev.map((row, r) => r === targetRow ? row.map((cell, c) => c === targetCol ? !cell : cell) : row))
  }

  useEffect(() => {
    setCells(
      initCells(rows, cols)
    )
  }, [rows, cols])

  return {
    cells,
    toggleCell,
  }
}

const initCells = (rows: number, cols: number) =>
  Array(rows).fill(null).map(() => Array(cols).fill(false))
