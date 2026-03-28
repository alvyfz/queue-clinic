import { Description, Checkbox as HeroCheckbox, Label } from '@heroui/react'
import type { CheckboxRootProps } from '@heroui/react'

export const Checkbox = ({
  id,
  name,
  description,
  label,
  ...props
}: CheckboxRootProps & {
  id?: string
  name?: string
  label?: string
  description?: string
}) => {
  return (
    <div>
      <HeroCheckbox id={id ?? name} name={name} {...props}>
        <HeroCheckbox.Control>
          <HeroCheckbox.Indicator />
        </HeroCheckbox.Control>
        {label || description ? (
          <HeroCheckbox.Content>
            {label && <Label htmlFor={id ?? name}>{label}</Label>}
            {description && <Description> {description}</Description>}
          </HeroCheckbox.Content>
        ) : null}
      </HeroCheckbox>
    </div>
  )
}
