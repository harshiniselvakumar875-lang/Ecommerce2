import React from 'react'
import StudentCard from './StudentCard.js'

function StudentList(student) {
  return (
    <div>
        <h1>List of Students</h1>
        {/* {student.map((students)=>
        <StudentCard student={students}/>
        )} */}
        <StudentCard/>

    </div>
  )
}

export default StudentList