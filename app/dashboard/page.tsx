
"use client"
import React from 'react'
import {useRouter} from 'next/navigation';


export default function page() {
const router =useRouter();
const handleClick = () => {
  console.log("Button clicked");
  router.push("/dashboard/analytics");

}
  return (
    <>
    <div>Dashboard page</div>
    <button onClick={handleClick}>Click me</button>
    </>
  )
}
