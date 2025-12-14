import {useRenderCount} from '../../hooks/useRenderCount.ts'
import {Level2} from '../Level2/Level2.tsx'
import {AppContext, firstAtom} from "../App/state.ts";
import {useContextAtom} from "../../storeUtil.tsx";

export function Level1() {
  const [firstValue,] = useContextAtom(AppContext, firstAtom);
  const renderCount = useRenderCount()

  return (
    <div className="component level-1">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Level 1</p>
      <p>First Value: {firstValue}</p>
      <Level2 />
    </div>
  )
}
