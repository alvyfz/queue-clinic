import { Pagination } from '@heroui/react'

type Props = {
  page: number
  total: number
  onChange: (page: number) => void
  className?: string
}

function getPageNumbers(page: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages: Array<number | 'ellipsis'> = []

  pages.push(1)

  if (page > 3) {
    pages.push('ellipsis')
  }

  const start = Math.max(2, page - 1)
  const end = Math.min(totalPages - 1, page + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (page < totalPages - 2) {
    pages.push('ellipsis')
  }

  pages.push(totalPages)

  return pages
}

export default function PaginationControl(props: Props) {
  const isPrevDisabled = props.page <= 1
  const isNextDisabled = props.page >= props.total

  return (
    <Pagination className={`w-fit ${props.className}`}>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            isDisabled={isPrevDisabled}
            onPress={() => props.onChange(props.page - 1)}
          >
            <Pagination.PreviousIcon />
          </Pagination.Previous>
        </Pagination.Item>

        {getPageNumbers(props.page, props.total).map((p, index) =>
          p === 'ellipsis' ? (
            <Pagination.Item key={`ellipsis-${index}`}>
              <Pagination.Ellipsis />
            </Pagination.Item>
          ) : (
            <Pagination.Item key={p}>
              <Pagination.Link
                isActive={p === props.page}
                onPress={() => props.onChange(p)}
              >
                {p}
              </Pagination.Link>
            </Pagination.Item>
          ),
        )}

        <Pagination.Item>
          <Pagination.Next
            isDisabled={isNextDisabled}
            onPress={() => props.onChange(props.page + 1)}
          >
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  )
}
