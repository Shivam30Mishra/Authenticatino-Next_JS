"use client"

import axios from 'axios'

export default function SignIn() {
  return (
    <>
      Sign In Page <br />
      <input></input>
      <input></input>
      <button onClick={async ()=>{
        const res = await axios.post("http://localhost:3000/api/signin",{
          username : "asd",
          password : "abcabc"
        })
        localStorage.setItem("token",res.data.token)
      }}>SignIn</button>
    </>
  )
}