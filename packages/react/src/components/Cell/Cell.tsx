import { FC } from "react"
import styles from "./Cell.module.css"

type Props = {
  checked: boolean
  onChange: () => void
}

export const Cell: FC<Props> = ({ checked, onChange }) => (
  <input type="checkbox" checked={checked} onChange={onChange} className={styles.cell} />
)
