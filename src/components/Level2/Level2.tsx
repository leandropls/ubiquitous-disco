import {useRenderCount} from '../../hooks/useRenderCount.ts'
import {Level3} from '../Level3/Level3.tsx'
import {Level3b} from '../Level3b/Level3b.tsx'
import {Level3c} from '../Level3c/Level3c.tsx'
import {Level2Context} from "./state.ts";
import {useComponentStore} from "../../storeUtil.tsx";

export function Level2() {
  const renderCount = useRenderCount();
  const store = useComponentStore();


  return (
    <Level2Context.Provider value={store}>
      <div className="component level-2">
        <div className="render-count">Renders: {renderCount}</div>
        <p>Level 2</p>
        <div className="level-2-children">
          <Level3/>
          <Level3b/>
          <Level3c/>
        </div>
      </div>
    </Level2Context.Provider>
  )
}
