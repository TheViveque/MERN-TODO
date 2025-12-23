import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'

const Signup = () => {
    const [username, setUserName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    // to navigate user on signin page after signup
    const navigateTo = useNavigate()

    // calling apis from ui
    // signup api calling when new registration
    const handleRegister = async(e)=>{
        e.preventDefault();
        try {
            const {data} = await axios.post("http://localhost:4001/user/signup",{
                username,
                email,
                password,
            },{
                withCredentials:true,
                headers:{
                    "Content-Type":"application/json"
                }
            })
            console.log(data)
            toast.success(data.message || "User registered successfully")
                        navigateTo("/login")
            localStorage.setItem("jwt", data.token);
            // localStorage.setItem("jwt",data.jwt);
            setUserName("")
            setEmail("")
            setPassword("")

        } catch (error) {
            console.log(error)
            toast.error(error.response.data.errors || "User registration failed")
        }
    }


    // User Interface
  return (
    <div>
     <div>


        <div className=' flex h-screen items-center justify-center bg-gray-500'>
            <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-lg'>
                <h2 className=' text-2xl font-semibold mb-5 text-center'>Sign up</h2>
                <form onSubmit={handleRegister}>
                    {/* username form */}
                    <div  className='mb-4'>
                        <label  className='block mb-2 font-semibold ' htmlFor="">Username</label>
                        <input  className='w-full p-3 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500' type="text" 
                        // whatever user is entering is being passed to  set state variable

                        value={username}  
                        onChange={(e)=>setUserName(e.target.value)}
                        placeholder='Enter your username' />
                    </div>


                    {/* Email */}
                    <div className='mb-4'>
                        <label className='block mb-2 font-semibold'  htmlFor="">Email</label>
                        <input className='w-full p-3 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500'  type="text"
                        
                        value={email} //use
                        onChange={(e)=>setEmail(e.target.value)}
                        placeholder='Enter your email' />
                    </div>


                    {/* Password */}
                    <div className='mb-4'>
                        <label className='block mb-2 font-semibold'  htmlFor="">Password</label>
                        <input className='w-full p-3 border rounded border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500'  type="text"

                        value={password}  //password entered by user will be stored in value named variable which is being passed
                        onChange={(e)=>setPassword(e.target.value)}
                        
                        placeholder='Password' />
                    </div>
                    <button type='submit' className='w-full bg-blue-600 text-white hover:bg-blue-900 duration-300 rounded-xl font-semibold p-3'>Signup</button>
                    <p className='mt-4 text-center text-gray-600 '>Already have an account?<Link to={"/login"} className='text-blue-600 hover:underline'> Login</Link></p>
                </form>
            </div>
        </div>
     </div>
    </div>
  )
}

export default Signup
