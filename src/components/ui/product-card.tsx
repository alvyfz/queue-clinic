import { Card, CardContent, CardFooter, Chip, Skeleton } from '@heroui/react'
import { useRouter } from '@tanstack/react-router'
import type { ContentSection } from '@/types/contents.type'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: ContentSection
  index?: number
  className?: string
  isNewArrival?: boolean
  isLoading?: boolean
}

export const ProductCard = ({
  product,
  className,
  isNewArrival,
  isLoading,
}: ProductCardProps) => {
  const router = useRouter()
  const { title, price, imageUrl, description } = product

  if (isLoading) {
    return (
      <Card
        className={cn(
          'w-full transition-all p-0 duration-300 group',
          className,
        )}
      >
        <CardContent className="overflow-visible p-0 relative aspect-square">
          <Skeleton className="h-full w-full rounded-none" />
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2 px-2 md:px-4 py-4">
          <div className="flex flex-col w-full gap-1">
            <div className="flex justify-between items-start w-full">
              <Skeleton className="h-4 w-2/3 rounded-lg" />
            </div>
            <Skeleton className="h-3 w-full rounded-lg" />
            <Skeleton className="h-3 w-3/4 rounded-lg" />
          </div>

          <Skeleton className="h-4 w-1/3 rounded-lg" />
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card
      className={cn(
        'w-full transition-all p-0 duration-300 hover:shadow-lg hover:-translate-y-1 group mb-1 cursor-pointer',
        className,
      )}
      role="button"
      tabIndex={0}
      onClick={() =>
        router.navigate({
          to: `/${product.path}`,
          reloadDocument: true,
        })
      }
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          router.navigate({
            to: `/${product.path}`,
            reloadDocument: true,
          })
        }
      }}
    >
      <CardContent className="overflow-visible p-0 relative aspect-square">
        <img
          loading="lazy"
          alt={title}
          className="w-full object-cover h-full transform transition-transform duration-500 group-hover:scale-105"
          src={imageUrl}
        />
        {/* Badge (Optional - Mock logic) */}
        {isNewArrival && (
          <Chip
            size="sm"
            className="absolute top-3 left-3 z-10 surface backdrop-blur-md px-3 py-1 rounded-full shadow-sm"
          >
            Baru
          </Chip>
        )}
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-2 px-2 md:px-4 pb-4">
        <div className="flex flex-col w-full gap-1">
          <div className="flex justify-between items-start w-full">
            <h3 className="text-base md:text-lg text-start font-semibold text-foreground line-clamp-1 group-hover:text-accent transition-colors font-serif">
              {title}
            </h3>
            {/* <div className="flex items-center gap-1">
              <StarIcon className="w-3.5 h-3.5 fill-warning text-warning" />
              <span className="text-xs font-medium text-default-500">
                {rating}
              </span>
            </div> */}
          </div>
          <p className="text-xs text-muted line-clamp-2 h-8 text-start">
            {description}
          </p>
        </div>

        <p className="text-base md:text-lg font-bold text-accent">
          {new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
          }).format(price || 0)}
        </p>
      </CardFooter>
    </Card>
  )
}
