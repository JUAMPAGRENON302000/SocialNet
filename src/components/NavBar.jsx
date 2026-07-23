import { Link, useNavigate } from "react-router-dom"
import React from "react";
import { useAuth } from "../context/AuthContext"


function NavBar(){

        
   

    const navigate=useNavigate()
    const {isAuthenticated, logout, user} = useAuth()

    return (
        <nav className="bg-zinc-700 my-3 flex justify-between py-5 px-10 rounded-lg">
           <Link to='/'>
           <h1 className="text-2xl font-bold">
                Tasks Manager
            </h1>
           </Link>
            <ul className="flex gap-x-2">
               {isAuthenticated ? (
                <>
                
                <li>
                Welcomen {user.username}
                </li>

                <li>
                <Link to='/add-task'  className="bg-indigo-500 px-4 py-1 rounded-sm" >
                Añadir tarea
                </Link>
                </li>

                <li>
                <Link to='/' className="bg-indigo-500 px-4 py-1 rounded-sm"
                onClick={() => {
                
                logout();
                
                }}
                
                >   
            Logout
        </Link>

                </li>

                <li>
                <Link to='/tasks'  className="bg-indigo-500 px-4 py-1 rounded-sm" >
                 tareas
                </Link>
                </li>
                
                </>
               ) : (
                
                <>
                <li>
                <Link to='/login' className="bg-indigo-500 px-4 py-1 rounded-sm"> 
                Login
                </Link>
                </li>

                <li>
                <Link to='/register'  className="bg-indigo-500 px-4 py-1 rounded-sm">
                Register
                </Link>
                </li>
                </>

               )}

            </ul>

        </nav>
    )


}

export default NavBar