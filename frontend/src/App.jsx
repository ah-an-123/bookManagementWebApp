import React from 'react'
import { Route, Routes} from 'react-router-dom'
import HomePage from '../Pages/HomePage'
import CreateBook from '../Pages/CreateBook'
import EditBook from '../Pages/EditBook'
import DeleteBook from '../Pages/DeleteBook'
import ShowBook from '../Pages/ShowBook'
export default function App() {
  return (
   <Routes>
    <Route path='/' element={<HomePage/>}/>
    <Route path='/books/create' element={<CreateBook/>}/>
    <Route path='/books/details/:id' element={<ShowBook/>}/>
    <Route path='/books/edit/:id' element={<EditBook/>}/>
    <Route path='/books/delete/:id' element={<DeleteBook/>}/>
   </Routes>  
  )
}
