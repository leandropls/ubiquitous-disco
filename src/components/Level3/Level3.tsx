import { useRenderCount } from '../../hooks/useRenderCount.ts'
import {AppContext, firstAtom} from "../App/state.ts";
import {useContextAtom} from "../../storeUtil.tsx";

export function Level3() {
  const renderCount = useRenderCount()
  const [firstValue,] = useContextAtom(AppContext, firstAtom);

  return (
    <div className="component level-3">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Level 3</p>
      <p>Value: {firstValue}</p>
    </div>
  )
}
