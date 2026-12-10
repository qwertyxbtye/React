import { useState } from 'react'
import './App.css'
import { Navbar } from './Navbar'
import useFetchdData from './Hooks/useFetchData'
import UserContainer from './UserContainer'


function App() {
  const [data, setData] = useState([]);

  let res = useFetchdData("https://dummyjson.com/users");

  return res === null ? (<p>no user found</p>) : (
    <>
      <Navbar/>
      <UserContainer users={res.users}/>
    </>
  )
}

export default App

// 1. React mounts App and calls App().
// 2. App() calls useFetchData(url).
// 3. Inside useFetchData, the useState calls initialize data = null.
// 4. useEffect registers the fetch callback—it does not run yet.
// 5. useFetch returns { data: null }.
// 6. App runs <p>no user found</p>.
// 7. After paint, React runs the registered useEffect, starting fetch(url).
// 8. res.json() resolves, runs setData(json).
// 9. React calls App() again, which calls useFetchData(url) again.
// 10. This time, useState ignores the initial values and hands back the stored state data: [...]
// 11. useEffect sees url didn't change, so it skips re-fetching.
// 12. App skips the loading and error checks, renders the <ul>, and React updates the DOM
