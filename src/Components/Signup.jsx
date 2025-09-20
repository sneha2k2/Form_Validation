import React, { useState } from 'react'
import "../Components/Signup.css"
import { formValidate } from '../Validation/validate'

function Signup() {

    let[userdata,setuserdata]=useState()

    let updateData=({target:{name,value}})=>
    {
        // console.log(value,name);
        setuserdata({userdata,[name]:value})
    }

    let finalData=(e)=>
    {
        e.preventDefault()
    }

  return (
    <form onSubmit={finalData}>
        <div className='head'>
            <h1 className='heading'>Sign Up Form</h1>
        <div className='user-content'>
            <input type="text" placeholder='Email address or mobile Number' name='email or mobile' onChange={updateData} />
        </div>
        <div className='pass-content'>
            <input type="password" placeholder='Enter your password' name='pwd' onChange={updateData}/>
        </div>
        <div className='dob-content'>
            <input type="date" placeholder='Date of Birth' name='dob' onChange={updateData} />
        </div>
        <div className='userinfo-content'>
            <input type="text" placeholder='Firstname'name='fullname' onChange={updateData} />
            <input type="text" placeholder='lastname' name='lastname' onChange={updateData} />
        </div>
        <button className='btn'>Sign Up</button>
     </div>
    </form>
  )
}

export default Signup