import { useRenderCount } from '../../hooks/useRenderCount'
import { secondAtom, useAppAtom } from '../App/state'

export function SecondValueComponent() {
  const renderCount = useRenderCount()
  const [secondValue] = useAppAtom(secondAtom)

  return (
    <div className="component second-value-component">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Second Value</p>
      <p>Value: {secondValue}</p>
    </div>
  )
}
