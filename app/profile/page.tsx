import axios from 'axios'

export default async function Profile() {
  const res = await axios.get("http://localhost:3000/api/profile",{
    headers : {
      token : localStorage.getItem('token')
    }
  })
  const profilePicture = res.data.avatarUrl
  return <div>
    {profilePicture}
  </div>
}

// below  is the react way to do this in next js it giving the client side rendered html page 
// "use client"
// import { useEffect } from 'react'
// import { useState  } from 'react'
// import axios from 'axios'

// export default function Profile() {
//   const [ profilePicture,SetProfilePicture ] = useState("")

//   useEffect(()=>{
//     const res = axios.get("http://localhost:3000/api/profile",{
//       headers : {
//         token : localStorage.getItem('token')
//       }
//     }).then(res=>{
//       SetProfilePicture(res.data.avatarUrl)
//     })
//   })
//   return <div>
//     {profilePicture}
//   </div>
// }