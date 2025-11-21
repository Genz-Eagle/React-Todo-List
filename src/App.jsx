import {useState} from 'react'
function App() {

  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [allTask, setAllTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    setAllTask([...allTask, {title, desc}])
    console.log("whtsytia")
    console.log(allTask)

    setTitle('');
    setDesc('')
  }

  const deleteHandler = (i) =>{
    let copyTask = [...allTask];
    copyTask.splice(i,1)
    setAllTask(copyTask)
  }

  const renderTask = allTask.map((t,i) => {
    return (
      <li key={i} className="flex justify-between px-5 py-4" >
      <div className="flex justify-between w-2/3" >
        <h5 className="text-2xl font-semibold" >{t.title}</h5>
        <h4 className="text-xl font-medium">{t.desc}</h4>
      </div>
      <button className="bg-red-500 p-2 text-2xl text-white font-bold rounded" onClick={() => {deleteHandler(i)}}>Delete</button>
    </li>
    )
    
  })

  return (
    <>
    <div>
      <h1 className="bg-black text-white text-5xl text-center font-bold p-5" >Todo List</h1>
      <form onSubmit={submitHandler}>
        <input className=" border-2 m-8 px-4 py-2 rounded text-2xl" type="text" placeholder="Enter Task Here" value={title} onChange={(e)=> {
          setTitle(e.target.value)
        }} />
      <input className="border-2 m-5 px-4 py-2 rounded text-2xl m-8" placeholder="Enter Description Here" value={desc} onChange={(e) => {
        setDesc(e.target.value)
      }} />

      <button className="bg-black text-white rounded font-bold text-2xl px-4 py-3 m-8" >Add Task</button>
      </form>
      
    </div>

    <hr/>
    <h3 className="bg-slate-300">{renderTask}</h3>
    </>
  )
}

export default App;