import { useRenderCount } from '../../hooks/useRenderCount.ts'
import {firstAtom, secondAtom, useAppAtom} from "../App/state.ts";

export function SimpleComponent() {
  const renderCount = useRenderCount()
  const [firstValue, setFirstValue] = useAppAtom(firstAtom);
  const [secondValue, setSecondValue] = useAppAtom(secondAtom);

  return (
    <div className="component simple-component">
      <div className="render-count">Renders: {renderCount}</div>
      <p>Simple Component</p>
      <p><button onClick={() => setFirstValue(firstValue + 1)}>Inc 1st</button></p>
      <p><button onClick={() => setSecondValue(secondValue + 1)}>Inc 2nd</button></p>
    </div>
  )
}
