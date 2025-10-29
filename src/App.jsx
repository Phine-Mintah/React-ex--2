import React from 'react'

const App = () => {
  return (
    <div>
      <div className='bg-red-500'>
        <h1 className="text-3xl font-bold text-blue-500 text-center ">Heading</h1>
        <p className='text-white'>This is a paragraph</p>
      </div>
      
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ml-8 mt-8">Click bait, click it</button>
    </div>
  )
}

export default App