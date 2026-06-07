import Link from 'next/link'
import React from 'react'

const AuthButtons = () => {
  return (
     <Link href={"/login"}>
            <button className="btn btn-primary btn-outline">Login</button>
          </Link>
  )
}

export default AuthButtons
