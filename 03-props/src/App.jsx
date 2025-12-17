import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Aditya' rollno='21' img='https://images.unsplash.com/photo-1761438180295-9ea187978263?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'></Card>
      <Card user='Sanket' rollno='22' img='https://images.unsplash.com/photo-1743361657693-7b60363b6d16?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'></Card>
      <Card user='Jaydip' rollno='24' img='https://images.unsplash.com/photo-1751097006268-ae4601fcb117?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDYwN3xDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'></Card>
      <Card user='Omi' rollno='25' img='https://images.unsplash.com/photo-1752801516481-cfb8c47ee9a3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'></Card>
    </div>
  )
}

export default App
