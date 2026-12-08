import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'     // Default Import/Export
import { data } from './components/Counter'    // Named Import/Export (ensure the names are same)


const Comp = () => (
  <div>
    <h1> Component inside another component </h1>
  </div>
)

const elem = (
  <div>
    <h1> element inside a component </h1>
  </div>
)

const elem2 = (
  <div>
    <h1> Elem2 </h1>
    {elem}               
  </div>
)



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Compenent Composition :</h1>
        <Comp/>       // Component inside component 
        {elem}        // React element inside a component

        // different ways of calling a component:

        <span>1.</span><Comp />
        <span>2.</span><Comp></Comp>
        <span>3.</span>{Comp()}
      </div>
    </>
  )
}

export default App
