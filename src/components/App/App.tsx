import './App.css'
import '../components.css'
import {SimpleComponent} from '../SimpleComponent/SimpleComponent.tsx'
import {Level1} from '../Level1/Level1.tsx'
import {SecondValueComponent} from '../SecondValueComponent/SecondValueComponent.tsx'
import {AppContextProvider, useAppStore} from "./state.ts";


function App() {
  const appState = useAppStore();
  return (
    <AppContextProvider value={appState}>
      <div className="app-container">
        <h1>React State Management Playground</h1>
        <div className="layout">
          <SimpleComponent/>
          <Level1/>
          <SecondValueComponent/>
        </div>
      </div>
    </AppContextProvider>
  )
}

export default App
