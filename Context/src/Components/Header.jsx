import React from 'react'
import { useContext } from 'react'
import { userContext } from '../Context/userContext'

const Header = () => {

    const { userName, setUserName } = useContext(userContext)

  return (
    <div>
        <div  style={{ display:'flex', alignItems: 'center', justifyContent: 'space-between', padding: '30px'}}>
          <div>
            <h1>LOGO</h1>
          </div>
          <div style={{ display:'flex', alignItems: 'center', justifyContent: 'space-around'}} >
            <a to='/' >Home</a>        {/* prevents from relaoding the page */}
            <a to='/about'> About</a>     {/* prevents from relaoding the page */}
            <a to='/contact'>Contact</a>     {/* prevents from relaoding the page */}
          </div> 
          <div>
            <input value={userName} onChange={(e) => setUserName(e.target.value)}/>
            <p>{userName}</p>     {/* prevents from relaoding the page */}
          </div>
        </div>
    </div>
  )
}

export default Header