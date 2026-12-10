import React from 'react'

const UserCard = ({user}) => {

    console.log(user);
    

  return (
    <div style={{ height:'200px', width: '130px', backgroundColor:'gray'}}>
        <p>{user.firstName}</p>
        <p>{user.lastName}</p>
        <p>{user.age}</p>
        <p>{user.gender}</p>
        <p>{user.phone}</p>
    </div>
  )
}

export default UserCard
