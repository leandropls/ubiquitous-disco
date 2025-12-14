import { useRenderCount } from '../../hooks/useRenderCount.ts'
import {firstAtom, useAppAtom} from "../App/state.ts";

export function Level3() {
  const renderCount = useRenderCount()
  const [firstValue,] = useAppAtom(firstAtom);

  return (
    <div className="component level-3">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Level 3</p>
      <p>Value: {firstValue}</p>
    </div>
  )
}
