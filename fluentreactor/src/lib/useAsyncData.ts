import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * Result type for async data loading
 */
export interface AsyncDataResult<T> {
  /** The loaded data, null until first successful load */
  data: T | null
  /** Whether data is currently loading */
  loading: boolean
  /** Error from the last fetch attempt */
  error: Error | null
  /** Manually trigger a refetch */
  refetch: () => void
}

/**
 * Hook for async data loading with loading, error, and success states.
 * Handles cleanup on unmount using AbortController pattern.
 * 
 * @param fetchFn Function that returns a promise with the data
 * @param dependencies Array of dependencies that trigger refetch when changed
 * @returns Object with data, loading, error states and refetch function
 * 
 * @example
 * ```tsx
 * const { data, loading, error, refetch } = useAsyncData(
 *   async () => {
 *     const response = await fetch('/api/users')
 *     return response.json()
 *   },
 *   []
 * )
 * ```
 */
export function useAsyncData<T>(
  fetchFn: () => Promise<T>,
  dependencies: unknown[]
): AsyncDataResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const fetchData = useCallback(async () => {
    // Cancel previous request if still in flight
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    // Create new abort controller for this request
    abortControllerRef.current = new AbortController()

    setLoading(true)
    setError(null)

    try {
      const result = await fetchFn()
      
      // Only update state if not aborted
      if (!abortControllerRef.current.signal.aborted) {
        setData(result)
        setLoading(false)
      }
    } catch (err) {
      // Only update error state if not aborted
      if (!abortControllerRef.current.signal.aborted) {
        setError(err instanceof Error ? err : new Error(String(err)))
        setLoading(false)
      }
    }
  }, [fetchFn])

  // Fetch on mount and when dependencies change
  useEffect(() => {
    fetchData()

    // Cleanup: abort in-flight request on unmount
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies)

  return {
    data,
    loading,
    error,
    refetch: fetchData,
  }
}
