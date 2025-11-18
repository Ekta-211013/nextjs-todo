

async function page({ params }) {
 
  const { id } = await params;  

 // console.log("id =", id);

  const res = await fetch(`http://localhost:3000/api/todo/${id}`);
 
  const todo = await res.json();
  //console.log("response=", todo);

  return (
    <div  className='border p-2 rounded w-100 items-center m-2'>
      <h1 className=" text-center underline ">Specific Todo Item</h1>
      <div>Task: {todo.work}</div>
      <div>Start: {todo.startDate}</div>
      <div>End: {todo.endDate}</div>
      <div>Assigned To: {todo.assignedTo}</div>
    </div>
  );
}

export default page;
