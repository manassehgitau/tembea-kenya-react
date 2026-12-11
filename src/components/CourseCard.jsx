// import React from 'react'

const CourseCard = ({course, isFeatured=false}) => { // course -> json and is featured is bool
  return (
    <div>
        {isFeatured && <p>Featured Course</p>}
        <p>{course.title}</p>
        <img src={course.image} alt="An \image of fort Jesus" />
        <p>{course.description} </p>
    </div>
  )
}

export default CourseCard