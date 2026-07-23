
import {useForm} from 'react-hook-form'
import { useTasks } from '../context/TasksContext'
import {useNavigate,useParams} from 'react-router-dom'
import { useEffect } from 'react'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
dayjs.extend(utc)

function TaskFormPage(){
    const {register, handleSubmit, setValue} = useForm()

    const {createTask,getTask,updateTask} = useTasks()
    
    const navigate=useNavigate()
    const params = useParams()

    useEffect(()=> {
        async function loadTask(){
            if(params.id){
                const trask = await getTask(params.id)
                console.log(task)
                setValue('titulo', task.titulo)
                setValue('descripcion', task.descripcion)
            }
        }
        loadTask()
    },[])

    const onSubmit = handleSubmit((data)=>{
        if(params.id) {
            updateTask(params.id,{
                ...data,
                fecha: dayjs.utc(data.fecha).format()
            })        
        } else{
            createTask({
                ...data,
                fecha: dayjs.utc(data.fecha).format()
            })
        }
        navigate('/tasks')
    })

    return (
        <div className='bg-zinc-800 max-w-md w-full p-10 rounded-md'>
            <form onSubmit={onSubmit}>
                <label htmlFor='titulo'>titulo</label>
                <input type="text" placeholder="Titulo"
                
                { ... register('titulo')}
                className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2"
                autoFocus

                />

                <label htmlFor='descripcion'>descripcion</label>

                <textarea rows="3" placeholder="Descripcion"
                
                {... register('descripcion')}
                className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2"

                >

                </textarea>

                <label htmlFor='fecha'>fecha</label>
                <input type='date' {... register('fecha')} 
            className="w-full bg-zinc-700 text-white px-4 py-2 rounded-md my-2"/>



                <button className='bg-indigo-500 px-3 py-2 rounded-md'>  
                    Save
                </button>
            

            </form>
        </div>
    )
}

export default TaskFormPage