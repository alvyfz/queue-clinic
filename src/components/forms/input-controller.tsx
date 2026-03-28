import { Controller } from 'react-hook-form'
import { Description, FieldError, Input, Label, TextField } from '@heroui/react'
import type { Control, FieldValues, Path } from 'react-hook-form'
import type { ComponentPropsWithoutRef } from 'react'

type VariantCompat =
  | 'primary'
  | 'secondary'
  | 'bordered'
  | 'flat'
  | 'underlined'
  | 'faded'

interface InputControllerProps<T extends FieldValues> extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'value' | 'defaultValue' | 'onChange' | 'size'
> {
  name: Path<T>
  control: Control<T>
  formatter?: (value: string) => string
  label?: string
  description?: string
  variant?: VariantCompat
  fullWidth?: boolean
  isDisabled?: boolean
  isReadOnly?: boolean
  isRequired?: boolean
  isInvalid?: boolean
  errorMessage?: string
}

export function InputController<T extends FieldValues>({
  name,
  control,
  formatter = (value: string) => value,
  label,
  description,
  variant,
  fullWidth,
  isDisabled,
  isReadOnly,
  isRequired,
  isInvalid,
  errorMessage,
  ...props
}: InputControllerProps<T>) {
  const mappedVariant: 'primary' | 'secondary' =
    variant === 'primary' || variant === 'secondary' ? variant : 'secondary'

  const effectiveDisabled = props.disabled ?? isDisabled
  const effectiveReadOnly = props.readOnly ?? isReadOnly
  const effectiveRequired = props.required ?? isRequired

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          isInvalid={Boolean(fieldState.error) || Boolean(isInvalid)}
          variant={mappedVariant}
          fullWidth={fullWidth ?? true}
          isDisabled={effectiveDisabled}
          isReadOnly={effectiveReadOnly}
          isRequired={effectiveRequired}
        >
          {label ? <Label>{label}</Label> : null}
          <Input
            {...props}
            name={field.name}
            disabled={effectiveDisabled}
            readOnly={effectiveReadOnly}
            required={effectiveRequired}
            value={
              props.type === 'number'
                ? field.value === null || field.value === undefined
                  ? ''
                  : String(field.value)
                : (field.value ?? '')
            }
            onChange={(e) => {
              if (props.type === 'number') {
                const num =
                  e.target.value === '' ? null : Number(e.target.value)
                field.onChange(num)
              } else {
                field.onChange(formatter(e.target.value))
              }
            }}
            onBlur={(e) => {
              if (props.type === 'number') {
                const num =
                  e.target.value === '' ? null : Number(e.target.value)
                field.onChange(num)
              }
              field.onBlur()
              props.onBlur?.(e)
            }}
          />
          {description ? <Description>{description}</Description> : null}
          <FieldError>{fieldState.error?.message ?? errorMessage}</FieldError>
        </TextField>
      )}
    />
  )
}
