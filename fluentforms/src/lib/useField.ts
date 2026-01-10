import type { Control, FieldError, FieldValues } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'

interface UseFieldResult {
  hasForm: boolean
  control?: Control<FieldValues>
  error?: FieldError
}

/**
 * Hook to access form control and field error when inside a FormProvider.
 */
export function useField(name: string): UseFieldResult {
  const form = useFormContext()

  if (!form || !name) {
    return { hasForm: false }
  }

  const {
    control,
    formState: { errors },
  } = form

  const error = errors?.[name] as FieldError | undefined

  return { hasForm: true, control, error }
}