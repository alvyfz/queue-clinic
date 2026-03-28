import { Controller } from 'react-hook-form'
import { useState } from 'react'
import { Eye, EyeClosed } from 'lucide-react'
import {
  Description,
  FieldError,
  InputGroup,
  Label,
  TextField,
} from '@heroui/react'
import type { Control, FieldValues, Path } from 'react-hook-form'
import type { ChangeEvent, ComponentPropsWithoutRef, FocusEvent } from 'react'

type VariantCompat =
  | 'primary'
  | 'secondary'
  | 'bordered'
  | 'flat'
  | 'underlined'
  | 'faded'

interface PasswordControllerProps<T extends FieldValues> extends Omit<
  ComponentPropsWithoutRef<'input'>,
  'value' | 'defaultValue' | 'onChange' | 'size' | 'type'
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

;('use client')

function InputPassword({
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
}: Omit<PasswordControllerProps<any>, 'control' | 'name'> & { name?: string }) {
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = () => setIsVisible(!isVisible)

  const mappedVariant: 'primary' | 'secondary' =
    variant === 'primary' || variant === 'secondary' ? variant : 'secondary'

  const effectiveDisabled = props.disabled ?? isDisabled
  const effectiveReadOnly = props.readOnly ?? isReadOnly
  const effectiveRequired = props.required ?? isRequired

  return (
    <TextField
      isInvalid={Boolean(isInvalid)}
      variant={mappedVariant}
      fullWidth={fullWidth ?? true}
      isDisabled={effectiveDisabled}
      isReadOnly={effectiveReadOnly}
      isRequired={effectiveRequired}
    >
      {label ? <Label>{label}</Label> : null}
      <InputGroup variant={mappedVariant}>
        <InputGroup.Input
          {...props}
          disabled={effectiveDisabled}
          readOnly={effectiveReadOnly}
          required={effectiveRequired}
          type={isVisible ? 'text' : 'password'}
        />
        <InputGroup.Suffix>
          <button
            aria-label={isVisible ? 'Hide password' : 'Show password'}
            className="text-muted-500 focus:outline-none"
            type="button"
            onClick={toggleVisibility}
          >
            {isVisible ? (
              <EyeClosed className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </InputGroup.Suffix>
      </InputGroup>
      {description ? <Description>{description}</Description> : null}
      <FieldError>{errorMessage}</FieldError>
    </TextField>
  )
}

function PasswordController<T extends FieldValues>({
  name,
  control,
  ...props
}: PasswordControllerProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <InputPassword
          {...props}
          name={field.name}
          value={field.value ?? ''}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            field.onChange(e.target.value)
          }
          onBlur={(e: FocusEvent<HTMLInputElement>) => {
            field.onBlur()
            props.onBlur?.(e)
          }}
          isInvalid={Boolean(fieldState.error) || Boolean(props.isInvalid)}
          errorMessage={fieldState.error?.message ?? props.errorMessage}
        />
      )}
    />
  )
}

export { InputPassword, PasswordController }
