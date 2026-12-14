// import React from 'react'

import CourseCard from "./components/CourseCard"
import Header from "./components/Header"
import Panel from "./components/Panel"
import RequirementsList from "./components/RequirementsList"

let course1 = {
  title: "Intro to react",
  image: "/mombasa.png",
  description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
}


let course2 = {
  title: "Intro to python",
  image: "/python.png",
  description: "python is a dynamically typed programming language in this course you will learn how to write python code"
}


const App = () => {
  return (
    <div>
      <Panel title="Learn More On tourism" children={<RequirementsList />}/>
      <Header />
      <CourseCard  course={course1} isFeatured={false}/>
      <CourseCard  course={course2} isFeatured={true}/>
    </div>
  )
}

export default App