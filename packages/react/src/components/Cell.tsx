import { FC } from "react"

type Props = {
  checked: boolean
  onChange: () => void
}

export const Cell: FC<Props> = ({ checked, onChange }) => (
  <input type="checkbox" checked={checked} onChange={onChange} />
)
