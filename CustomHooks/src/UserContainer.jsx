import React from 'react'
import UserCard from './UserCard'


const UserContainer = ({ users }) => {


  return (
    <div style={{ padding: '40px', display: 'flex', gap: '20px', flexWrap: "wrap" }}>
        {users.map(user => <UserCard user={user}/>)}
    </div>
  )
}

export default UserContainer
