import { Controller } from 'react-hook-form'
import { Description, FieldError, Label, ListBox, Select, Spinner } from '@heroui/react'
import type { Control, FieldValues, Path } from 'react-hook-form'
import type { ComponentPropsWithoutRef } from 'react'
import type { Key } from '@react-types/shared'

type VariantCompat =
  | 'primary'
  | 'secondary'
  | 'bordered'
  | 'flat'
  | 'underlined'
  | 'faded'

interface SelectControllerProps<T extends FieldValues> {
  name: Path<T>
  control: Control<T>
  options: Array<{ label: string; key: string | number }>
  label?: string
  description?: string
  placeholder?: string
  variant?: VariantCompat
  fullWidth?: boolean
  isDisabled?: boolean
  isLoading?: boolean
  isRequired?: boolean
  isInvalid?: boolean
  errorMessage?: string
  disabledKeys?: Iterable<Key>
  className?: string
}

export function SelectController<T extends FieldValues>({
  name,
  control,
  options,
  label,
  description,
  placeholder,
  variant,
  fullWidth,
  isDisabled,
  isLoading,
  isRequired,
  isInvalid,
  errorMessage,
  disabledKeys,
  ...props
}: SelectControllerProps<T>) {
  const mappedVariant: 'primary' | 'secondary' =
    variant === 'primary' || variant === 'secondary' ? variant : 'secondary'

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Select
          variant={mappedVariant}
          fullWidth={fullWidth ?? true}
          isDisabled={Boolean(isDisabled) || Boolean(isLoading)}
          isRequired={isRequired}
          isInvalid={Boolean(fieldState.error) || Boolean(isInvalid)}
          selectedKey={(field.value ?? null) as unknown as Key | null}
          onSelectionChange={(key) => field.onChange(key)}
          disabledKeys={disabledKeys}
          aria-label={label ?? String(name)}
          className={props.className}
        >
          {label ? <Label>{label}</Label> : null}
          <Select.Trigger>
            <Select.Value>{placeholder}</Select.Value>
            {isLoading ? <Spinner className="size-4" /> : <Select.Indicator />}
          </Select.Trigger>
          {description ? <Description>{description}</Description> : null}
          <Select.Popover>
            <ListBox>
              {options.map((option) => (
                <ListBox.Item
                  id={option.key as Key}
                  key={option.key}
                  textValue={option.label}
                >
                  {option.label}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
          <FieldError>{fieldState.error?.message ?? errorMessage}</FieldError>
        </Select>
      )}
    />
  )
}
