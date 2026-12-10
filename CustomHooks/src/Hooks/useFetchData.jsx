import React, { useEffect, useState } from 'react'

const useFetchData = (url) => {
  const [data,setData] = useState(null)

  useEffect( () => {
    async function fetchdata() {
        let res = await fetch(url)
        let jsondata = await res.json()
        setData(jsondata)
    }

    fetchdata()
  },[url])

  return data
}

export default useFetchData