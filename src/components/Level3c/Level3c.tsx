import { useRenderCount } from '../../hooks/useRenderCount'
import { thirdAtom, useLevel2Atom } from '../Level2/state'

export function Level3c() {
  const renderCount = useRenderCount()
  const [thirdValue, setThirdValue] = useLevel2Atom(thirdAtom)

  return (
    <div className="component level-3c">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Level 3c</p>
      <button onClick={() => setThirdValue(thirdValue + 1)}>
        Inc 3rd
      </button>
    </div>
  )
}
