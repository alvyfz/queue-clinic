import { ListBox, Select } from '@heroui/react'

const selectData = [
  {
    label: '5',
    key: 5,
  },
  {
    label: '10',
    key: 10,
  },
  {
    label: '20',
    key: 20,
  },
]

const SelectRowPage = ({
  value,
  onChange,
}: {
  value: number
  onChange: (value: number) => void
}) => {
  return (
    <Select
      className="w-20"
      selectedKey={String(value)}
      onSelectionChange={(key) => {
        onChange(Number(key))
      }}
      variant="secondary"
      aria-label="select-row-page"
      size="sm"
    >
      <Select.Trigger>
        <Select.Value>
          {selectData.find((item) => item.key === value)?.label ??
            String(value)}
        </Select.Value>
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover placement="bottom start">
        <ListBox>
          {selectData.map((item) => (
            <ListBox.Item
              id={String(item.key)}
              key={item.key}
              textValue={item.label}
              aria-label={`select-row-page-${item.key}`}
            >
              {item.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  )
}

export { SelectRowPage }
