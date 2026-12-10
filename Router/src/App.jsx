import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Link, Outlet } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        {/* { Header } */}
        <div  style={{ display:'flex', alignItems: 'center', justifyContent: 'space-between', padding: '30px'}}>
          <div>
            <h1>LOGO</h1>
          </div>
          <div style={{ display:'flex', alignItems: 'center', justifyContent: 'space-around'}} >
            <Link to='/' >Home</Link>        {/* prevents from relaoding the page */}
            <Link to='/about'> About</Link>     {/* prevents from relaoding the page */}
            <Link to='/contact'>Contact</Link>     {/* prevents from relaoding the page */}
          </div> 
          <div>
            <Link to='/login'>Login</Link>     {/* prevents from relaoding the page */}
          </div>
        </div>
        <Outlet/>
      </div>
    </>
  )
}

export default App
