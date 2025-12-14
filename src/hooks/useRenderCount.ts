import { useRef } from 'react'

export function useRenderCount() {
  const renderCount = useRef(0)
  // eslint-disable-next-line react-hooks/refs
  renderCount.current += 1
  // eslint-disable-next-line react-hooks/refs
  return renderCount.current
}
