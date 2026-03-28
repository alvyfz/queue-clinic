import { CheckCircle2, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SelectionCardProps {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  isSelected: boolean
  onSelect: (id: string) => void
  isDisabled?: boolean
}

export const SelectionCard: React.FC<SelectionCardProps> = ({
  id,
  title,
  description,
  icon,
  isSelected,
  onSelect,
  isDisabled,
}) => {
  return (
    <div
      onClick={() => !isDisabled && onSelect(id)}
      className={cn(
        'relative cursor-pointer rounded-xl border bg-background p-5 shadow-sm transition-all duration-200',
        isDisabled
          ? 'cursor-not-allowed opacity-50'
          : isSelected
            ? 'border-accent ring-2 ring-accent/50'
            : 'border-default-200 hover:border-default-400',
      )}
    >
      <div className="absolute top-4 right-4">
        {isSelected ? (
          <CheckCircle2 className="h-5 w-5 text-accent" />
        ) : (
          <Circle className="h-5 w-5 text-muted-300" />
        )}
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex-shrink-0">{icon}</div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
          <p className="text-sm text-muted-500 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
