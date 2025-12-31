import React, {useState} from 'react'


const App = () => {

  const [notes, setNotes] = useState('');
  const [details, setDetails] = useState('');

  const [task, setTask] = useState([]);

  const submitHolder = (e) => {
    e.preventDefault();
    
    setDetails('');
    setNotes('');
    
  

  
  const copyTask = [...task];
  copyTask.push({notes: notes, details: details});

  setTask(copyTask);
  console.log(task);
  }

  const deleteNote = (idx)=> {
    const copyTask = [...task];
    
    copyTask.splice(idx, 1);

    setTask(copyTask); 
  }
  

  return (
    <div className='h-screen lg:flex bg-[url("https://t4.ftcdn.net/jpg/02/74/77/35/360_F_274773563_zOhj4BISY2sF39FQ131LWF2LXC5eL6TA.jpg")] text-black'>
      <form onSubmit={(e) => {
        submitHolder(e);
      }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10 '>
        <h1 className='text-4xl font-bold'>Notes</h1>

        <input 
          type="text" 
          placeholder='Enter notes heading'
          className='px-5 w-full py-2 font-medium border-2 outline-none rounded'
          value={notes}
          onChange={(e)=>{
            setNotes(e.target.value)
          }}
        />

        <textarea
          type="text" 
          placeholder='Enter Details'
          className='px-5 w-full h-32 py-2 flex items-start flex-row font-medium border-2 outline-none rounded'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        />
        <button className='bg-black w-full text-white text-bold px-5 py-2 font-medium rounded active:bg-green-950'>Add Notes</button>


        
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes </h1>
        <div className='flex flex-wrap items-start justify-start gap-5 h-[90%] overflow-auto'>
          {task.map(function(elem, idx){
            return <div key={idx} className='relative flex flex-col justify-between items-start h-50 w-40 bg-cover text-black font-semibold pb-8 pt-6 rounded-3xl bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeigVqx1Lfyb0l2i1Z34B4Z2EbtMIMKNBRPg&s")]'>
              <div>  
                <h3 className='leading-tight px-2 py-1 text-xl font-bold'>{elem.notes}</h3>
                <p className='mt-2 leading-tight px-2 font-medium text-sm text-gray-700'>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx);
              }

              } className='w-full cursor-pointer active:scale-95 bg-black text-white py-1 text-xs rounded font-bold'>Delete</button>
            </div>
          })}

      
          

        </div>
      </div>
    </div>
  )
}

export default App
