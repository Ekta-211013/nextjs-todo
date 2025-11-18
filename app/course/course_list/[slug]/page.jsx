
//import React,{use} from 'react'

 async function page({params}) {
   const {slug} =  await params
  //console.log(params)
  return (
    <div>
       <h1> this is a course list page :{slug} </h1>
    </div>
  )
}

export default page
