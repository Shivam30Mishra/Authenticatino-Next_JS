import jwt from 'jsonwebtoken'
import { NextRequest, NextResponse } from "next/server";

export default async function Profile(req : NextRequest) {
  const headers = req.headers
  const authorizationHeader = headers['authorization']
  const decoded = jwt.decode(authorizationHeader,"SECRET")
  cosnt userId = decoded.userId

  // hit the DB to get the users profile picture

  return NextResponse.json({
    avatarUrl : "http://images.google.com/cat.png"
  })
}

// app.get("/profile",authMiddleware,(req,res)=>{

// })