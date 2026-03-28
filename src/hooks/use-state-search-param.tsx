import { useNavigate, useSearch } from '@tanstack/react-router'
import { useEffect, useMemo, useState } from 'react'
import useDebounce from './use-debounce'

function useStateSearchParams<T extends Record<string, any>>(
  defaultValue: T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [state, setState] = useState<T>(defaultValue)
  const [isFinishCheck, setIsFinishCheck] = useState(false)

  const navigate = useNavigate()

  const searchParams = useSearch({ strict: false })

  const debounceValue = useDebounce(state, 500)

  const arrayOfTypeNumber = useMemo((): Array<string> => {
    const arr: Array<string> = []
    Object.entries(defaultValue).forEach(([key, value]) => {
      if (typeof value === 'number') {
        arr.push(key)
      }
    })
    return arr
  }, [defaultValue])

  const updateMultipleParams = (updates: T) => {
    navigate({
      to: '.',
      search: (prev: any) => {
        const newParams = { ...prev }

        Object.entries(updates).forEach(([key, value]) => {
          if (value === null || value === undefined || value === '') {
            delete newParams[key]
          } else {
            newParams[key] = value
          }
        })

        return newParams
      },
      replace: true,
      resetScroll: false,
    })
  }

  useEffect(() => {
    const updates: Partial<T> = {}
    let hasUpdates = false

    for (const key of Object.keys(defaultValue)) {
      const data = (searchParams as any)[key]

      if (data !== null && data !== undefined && data !== '') {
        const dataFinal = arrayOfTypeNumber.includes(key) ? Number(data) : data

        if (arrayOfTypeNumber.includes(key) && isNaN(dataFinal as number)) {
          continue
        }

        updates[key as keyof T] = dataFinal
        hasUpdates = true
      }
    }

    if (hasUpdates) {
      setState((prev) => ({ ...prev, ...updates }))
    } else {
      updateMultipleParams(state)
    }
    setIsFinishCheck(true)
  }, [])

  useEffect(() => {
    if (isFinishCheck) {
      updateMultipleParams(state)
    }
  }, [debounceValue])

  return [state, setState]
}

export default useStateSearchParams
