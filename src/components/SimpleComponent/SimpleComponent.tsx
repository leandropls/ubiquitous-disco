import { useRenderCount } from '../../hooks/useRenderCount.ts'
import {AppContext, firstAtom, secondAtom} from "../App/state.ts";
import {useContextAtom} from "../../storeUtil.tsx";

export function SimpleComponent() {
  const renderCount = useRenderCount()
  const [firstValue, setFirstValue] = useContextAtom(AppContext, firstAtom);
  const [secondValue, setSecondValue] = useContextAtom(AppContext, secondAtom);

  return (
    <div className="component simple-component">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Simple Component</p>
      <p><button onClick={() => setFirstValue(firstValue + 1)}>Inc 1st</button></p>
      <p><button onClick={() => setSecondValue(secondValue + 1)}>Inc 2nd</button></p>
    </div>
  )
}
