import { Controller } from 'react-hook-form'
import { Description, FieldError, Label, TextArea, TextField } from '@heroui/react'
import type { Control, FieldValues, Path } from 'react-hook-form'
import type { ComponentPropsWithoutRef } from 'react'

type VariantCompat =
  | 'primary'
  | 'secondary'
  | 'bordered'
  | 'flat'
  | 'underlined'
  | 'faded'

interface TextAreaControllerProps<T extends FieldValues>
  extends Omit<
    ComponentPropsWithoutRef<'textarea'>,
    'value' | 'defaultValue' | 'onChange' | 'size'
  > {
  name: Path<T>
  control: Control<T>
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

function TextAreaController<T extends FieldValues>({
  name,
  control,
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
}: TextAreaControllerProps<T>) {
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
          <TextArea
            {...props}
            name={field.name}
            value={field.value ?? ''}
            disabled={effectiveDisabled}
            readOnly={effectiveReadOnly}
            required={effectiveRequired}
            onChange={(e) => field.onChange(e.target.value)}
            onBlur={(e) => {
              field.onBlur()
              props.onBlur?.(e)
            }}
            className="min-h-[100px] resize-y"
          />
          {description ? <Description>{description}</Description> : null}
          <FieldError>{fieldState.error?.message ?? errorMessage}</FieldError>
        </TextField>
      )}
    />
  )
}

export { TextAreaController }
