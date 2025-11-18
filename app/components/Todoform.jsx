"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';


function Todoform() {
  const [form, setForm] = useState({ work: '', startDate: '', endDate: '', assignedTo: '', userId: '' })
  const [todos, setTodos] = useState([])
  const [showTodos , setShowTodos] = useState(false)
  const [editIndex, setEditIndex] = useState(null) ;
  const [files , setfiles] = useState()

  
  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }


  const handleSubmit = async (e) => {
    e.preventDefault()
    //console.log(files);
  
    
  const formData = new FormData();
  formData.set('file',files)

  // Append form fields
  formData.append("work", form.work);
  formData.append("startDate", form.startDate);
  formData.append("endDate", form.endDate);
  formData.append("assignedTo", form.assignedTo);
  formData.append("userId", form.userId);


    if (editIndex !== null) {
      const updatedTodo = { ...form }
      await fetch(`/api/todo/${editIndex}`, {
        method: "PATCH",
        body:formData
        //headers: { "Content-type": "application/json" },
        //body: JSON.stringify(updatedTodo),
      })

      const updatedTodos = todos.map((todo) =>
  todo.id === editIndex ? updatedTodo : todo
);

      console.log(updatedTodo)

      updatedTodos[editIndex] = updatedTodo
      setTodos(updatedTodos)

      setEditIndex(null)
    } else {
      const res= await fetch("/api/todo", {
        method: "POST",
       // headers: { "Content-type": "application/json" },
        //body: JSON.stringify(form),
        body:formData
      })
      const newTodo = await res.json();
      console.log("new todo ",newTodo)

      setTodos(t => [...t, newTodo]);
      alert("Todos successfully added ")
    }
    setfiles(null)
    setForm({ work: '', startDate: '', endDate: '', assignedTo: '', userId: '' })
  }


  const handleDelete = async(index) => {
 const id = todos[index].id;
    try {
    const res = await fetch(`/api/todo/${id}`, {
      method: 'DELETE',
    });
    const del = todos.filter((todo) => todo.id !== id)
    alert("Todo deleted successfully ")
     setTodos(del)
   
  }catch(err){
    console.log(err)
  }
}

  const handleEdit = (index) => {
    setForm(todos[index])
    setEditIndex((todos[index]).id)
  }

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch("/api/todo")
      const data = await res.json()
      setTodos(data)
    }
    fetchTodos()
  }, [])

  return (
    <div className='max-w-xl mx-auto mt-10 p-4 border rounded'>
      <h1 className='text-xl font-semibold text-center mb-4'>TODO APP</h1>

      <form onSubmit={handleSubmit} className='space-y-3'>
        <input type="text" name='work' value={form.work}  placeholder='Enter work' onChange={handleChange} className='w-full border px-2 py-1 rounded' />
        <div className='flex gap-2'>
          <input type="date" name="startDate" value={form.startDate} onChange={handleChange} className='w-full border px-2 py-1 rounded'/>
          <input type="date" name="endDate" value={form.endDate} onChange={handleChange} className='w-full border px-2 py-1 rounded' />
        </div>

        <input type="text" name='assignedTo' value={form.assignedTo} placeholder='Assigned to' onChange={handleChange} className='w-full border px-2 py-1 rounded'/>
        <input type="text" name='userId' value={form.userId} placeholder='User ID' onChange={handleChange} className='w-full border px-2 py-1 rounded'/>

        <button type='submit' className='bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 mr-2'>
          {editIndex !== null ? 'Update Todo' : 'Add Todo'}
        </button>

        <button type='button' className='bg-blue-500 text-white px-4 py-1 mr-3 rounded hover:bg-blue-600' onClick={() => setShowTodos(prev => !prev)}>
          {showTodos ? 'Hide todos' : 'Show todos'}
        </button>        
        <input type="file" name='file' className='w-full border px-2 py-1 rounded'  onChange={(e)=>setfiles(e.target.files[0])}/>

      </form>

      {showTodos && (
        <>
          <h2 className='text-lg font-medium mt-6 mb-2 text-center'>Todo Lists</h2>
          <ul className='space-y-2'>
            {todos.map((todo, index) => (
              <li key={index} className='border p-2 rounded'>
                <div>
                  <div>Task: {todo.work}</div>
                  <div>Start: {todo.startDate}</div>
                  <div>End: {todo.endDate}</div>
                  <div>Assigned To: {todo.assignedTo}</div>
                </div>
                <div className='flex items-right justify center'>
                  <button className='bg-red-500 text-gray-100 px-3 py-1 rounded-lg mx-2' onClick={() => handleDelete(index)}>delete</button>
                  <button className='bg-yellow-500 text-gray-100 px-3 py-1 rounded-lg' onClick={() => handleEdit(index)}>Edit</button>
                  <button className='bg-green-500 text-gray-100 px-3 py-1 rounded-lg mx-2'><Link href={`/todos/${todo.id}`} >FindById</Link></button>
               
                </div>
              </li>
            ))}
          </ul>

          
        </>
      )}
    </div>
  )
}

export default Todoform
