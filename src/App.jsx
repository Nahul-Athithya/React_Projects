import { useState } from 'react'
import Card from './learnings/ClassTest'
import Student from './learnings/Student'
import Button from './learnings/Button'
import LearningArray from './learnings/LearningArray'

import propType from 'prop-types'
import img from '../src/assets/Dess_img.jpg'
import re from './assets/react.svg'


function App() {
  return (
      <div className= " flex gap-5 h-screen bg-gray-600 p-10">
        <Card image={img} title="nahul"/>
        <Card image={img} title="nihil"/>
        <Card image={re} title="nahul"/>
        <Card image={img} title="adhi"/>

        <LearningArray />
        
        <div className='flex flex-col gap-5'>
          <Student age={22} isStudent={true} />
        </div>
        <Button />
      </div>

  )
}

Student.propType = {
  name: propType.string,
  age: propType.number,
  isStudent: propType.bool
}


export default App
