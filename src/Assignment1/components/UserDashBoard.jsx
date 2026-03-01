import React from 'react'

const UserDashBoard = () => {
     const users = [
    {
      id: 1,
      userName: "GANESH",
      role: "Developer",
    },
    {
      id: 2,
      userName: "Sathwik",
      role: "Tester",
    },
    {
      id: 3,
      userName: "Sanjay",
      role: "UI/UX",
    },
  ];
  return (
    <div>
{users.map((user)=>{
    return(
        <div key={user.id}>{user.userName} - {user.role}</div>
    )
})}
    </div>
  )
}

export default UserDashBoard
