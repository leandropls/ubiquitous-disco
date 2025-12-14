import { useRenderCount } from '../../hooks/useRenderCount'
import {AppContext, secondAtom} from '../App/state'
import {useContextAtom} from "../../storeUtil.tsx";

export function SecondValueComponent() {
  const renderCount = useRenderCount()
  const [secondValue] = useContextAtom(AppContext, secondAtom)

  return (
    <div className="component second-value-component">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Second Value</p>
      <p>Value: {secondValue}</p>
    </div>
  )
}
