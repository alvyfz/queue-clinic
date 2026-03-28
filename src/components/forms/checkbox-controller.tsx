import { Controller } from 'react-hook-form'
import { Checkbox, ErrorMessage, Label } from '@heroui/react'
import type { Control, FieldValues, Path } from 'react-hook-form'
import type { ComponentPropsWithoutRef } from 'react'

interface CheckboxControllerProps<T extends FieldValues>
  extends Omit<
    ComponentPropsWithoutRef<'input'>,
    'value' | 'defaultValue' | 'onChange' | 'type'
  > {
  name: Path<T>
  control: Control<T>
  isDisabled?: boolean
  isReadOnly?: boolean
  isRequired?: boolean
  isInvalid?: boolean
  errorMessage?: string
}

export function CheckboxController<T extends FieldValues>({
  name,
  control,
  ...props
}: CheckboxControllerProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <div>
          <Checkbox
            id={props.id ?? field.name}
            name={field.name}
            isSelected={Boolean(field.value)}
            onChange={field.onChange}
            isDisabled={props.disabled ?? props.isDisabled}
            isReadOnly={props.readOnly ?? props.isReadOnly}
            isRequired={props.required ?? props.isRequired}
            isInvalid={Boolean(fieldState.error) || Boolean(props.isInvalid)}
          >
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            {props.children ? (
              <Checkbox.Content>
                <Label>{props.children}</Label>
              </Checkbox.Content>
            ) : null}
          </Checkbox>
          {fieldState.error?.message || props.errorMessage ? (
            <ErrorMessage className="mt-1 text-xs text-danger">
              {fieldState.error?.message ?? props.errorMessage}
            </ErrorMessage>
          ) : null}
        </div>
      )}
    />
  )
}
