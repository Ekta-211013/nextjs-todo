import React from 'react';
//import Link from 'next/Link'
import Link from 'next/link';

function page() {
  return (
    <div>
      <h1>course page</h1>
       <ul>
        <li ><Link href={`/course/course_list/course-1`}>course 1</Link></li>
         <li ><Link href={`/course/course_list/course-2`}>course 2</Link></li>
          <li ><Link href={`/course/course_list/course-3`}>course 3</Link></li> 
          <li ><Link href={`/course/course_list/course-4`}>course 4</Link></li>
           <li ><Link href={`/course/course_list/course-5`}>course 5</Link></li>
       </ul>
    </div>
  )
}

export default page
