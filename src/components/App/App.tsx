import './App.css'
import '../components.css'
import {SimpleComponent} from '../SimpleComponent/SimpleComponent.tsx'
import {Level1} from '../Level1/Level1.tsx'
import {SecondValueComponent} from '../SecondValueComponent/SecondValueComponent.tsx'
import {AppContext} from "./state.ts";
import {useComponentStore} from "../../storeUtil.tsx";


function App() {
  const appState = useComponentStore();
  return (
    <AppContext.Provider value={appState}>
      <div className="app-container">
        <h1>React State Management Playground</h1>
        <div className="layout">
          <SimpleComponent/>
          <Level1/>
          <SecondValueComponent/>
        </div>
      </div>
    </AppContext.Provider>
  )
}

export default App
