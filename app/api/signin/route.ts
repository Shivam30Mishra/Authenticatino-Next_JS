import jwt from 'jsonwebtoken'
import { NextRequest, NextResponse } from 'next/server';


export async function POST(req : NextRequest) {
  // ideally we should check in the DB if the same user exists but for now we are assuming it giving the right username and password

  const body = await  req.json();

  const username = body.username
  const password = body.password
  // check in DB

  const userId = 1 
  const token = jwt.sign({
    userId
  },"SECRET")

  return NextResponse.json({
    token
  })
}

// the express code for above look like this 
// app.post("/signin",(req,res)=>{
//   const { username,password } = req.body
//   const token = jwt.sign({
//     userId
//   },"SECRET")
//   res.json({
//     token
//   })
// })