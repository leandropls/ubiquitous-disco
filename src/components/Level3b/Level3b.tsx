import { useRenderCount } from '../../hooks/useRenderCount'
import {thirdAtom, useLevel2Atom} from "../Level2/state.ts";

export function Level3b() {
  const renderCount = useRenderCount()
  const [thirdValue,] = useLevel2Atom(thirdAtom);

  return (
    <div className="component level-3b">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Level 3b</p>
      <p>Value: {thirdValue}</p>
    </div>
  )
}
