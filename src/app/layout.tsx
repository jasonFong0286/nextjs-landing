import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Your Name — Portfolio',
  description: 'Portfolio built with Next.js and Tailwind CSS',
}


export default function RootLayout({ children }:{ children: React.ReactNode }){
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}