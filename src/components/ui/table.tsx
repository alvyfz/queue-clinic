import { Table as HeroTable, Skeleton } from '@heroui/react'
import type { ReactNode } from 'react'
import type { Selection } from '@heroui/react'

const TableRoot = ({
  ariaLabel,
  columns,
  rows,
  selectedKeys,
  isLoading,
  NumberOfRows,
  onSelectionChange,
  children,
  emptyComponent,
}: {
  ariaLabel: string
  columns: Array<TableColumns>
  rows: Array<Record<string, any>>
  selectedKeys?: Selection
  isLoading?: boolean
  rowsCount?: number
  NumberOfRows?: number
  onSelectionChange?: (keys: Selection) => void
  children: (row: Record<string, any>) => ReactNode
  emptyComponent?: ReactNode
}) => {
  const showEmptyState = !isLoading && rows.length === 0

  return (
    <HeroTable variant="secondary">
      <HeroTable.ScrollContainer>
        <HeroTable.Content
          aria-label={ariaLabel}
          className="min-w-[600px]"
          {...(selectedKeys
            ? {
                selectionMode: 'multiple' as const,
                selectedKeys,
                onSelectionChange,
              }
            : {})}
        >
          <HeroTable.Header>
            {columns.map((column) => (
              <HeroTable.Column
                key={column.key}
                id={column.key}
                aria-label={`${ariaLabel}-head-${column.key}`}
              >
                {column.label}
              </HeroTable.Column>
            ))}
          </HeroTable.Header>

          <HeroTable.Body>
            {isLoading ? (
              Array.from({ length: NumberOfRows || 5 }).map((_, rowIndex) => (
                <HeroTable.Row
                  key={`skeleton-row-${rowIndex}`}
                  id={`skeleton-row-${rowIndex}`}
                >
                  {columns.map((col) => (
                    <HeroTable.Cell
                      key={`skeleton-cell-${col.key}-${rowIndex}`}
                    >
                      <Skeleton className="h-7 w-full rounded-lg" />
                    </HeroTable.Cell>
                  ))}
                </HeroTable.Row>
              ))
            ) : showEmptyState ? (
              <HeroTable.Row id="empty" key="empty">
                {emptyComponent ? (
                  <HeroTable.Cell colSpan={columns.length} className="py-6">
                    {emptyComponent}
                  </HeroTable.Cell>
                ) : (
                  <HeroTable.Cell
                    colSpan={columns.length}
                    className="py-6 text-center text-muted-500"
                  >
                    Data tidak ditemukan.
                  </HeroTable.Cell>
                )}
              </HeroTable.Row>
            ) : (
              rows.map((row) => children(row))
            )}
          </HeroTable.Body>
        </HeroTable.Content>
      </HeroTable.ScrollContainer>
    </HeroTable>
  )
}

export const Table = Object.assign(TableRoot, {
  Row: HeroTable.Row,
  Cell: HeroTable.Cell,
}) as typeof TableRoot & {
  Row: typeof HeroTable.Row
  Cell: typeof HeroTable.Cell
}

export interface TableColumns {
  key: string
  label: string
}
