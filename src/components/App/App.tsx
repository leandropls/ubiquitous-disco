import './App.css'
import '../components.css'
import {SimpleComponent} from '../SimpleComponent/SimpleComponent.tsx'
import {Level1} from '../Level1/Level1.tsx'
import {SecondValueComponent} from '../SecondValueComponent/SecondValueComponent.tsx'
import {useState} from "react";
import {createStore, Provider as JotaiProvider} from "jotai";
import {AppContext} from "./state.ts";


function App() {
  const [store] = useState(() => createStore());
  return (
    <AppContext.Provider value={store}>
      <JotaiProvider store={store}>
        <div className="app-container">
          <h1>React State Management Playground</h1>
          <div className="layout">
            <SimpleComponent/>
            <Level1/>
            <SecondValueComponent/>
          </div>
        </div>
      </JotaiProvider>
    </AppContext.Provider>
  )
}

export default App
