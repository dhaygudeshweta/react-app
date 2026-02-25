import { useActionState, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


  const handlesubmit=async(previousData,FormData)=>{
    let name=FormData.get('name');
    let password=FormData.get('password');
    await new Promise(res=>setTimeout(res,2000))

    console.log("handle submit called",name,password);
    if(name && password)
    {
      return{message:'data submiites',name,password}
    }
    else{
      return{error:'failed to submit',name,password}
      }
    }

  
  const [data ,action,pending]=useActionState(handlesubmit,undefined);
  
  return (
    
      <div>
        <h2>useSatateAction methods</h2>

        <form action={action}>
          <input  defaultValue={data?.name} text="text" placeholder='enter name' name="name"></input>
          <br></br>
          <br></br>
          <input defaultValue={data?.password} text="password" placeholder='enter Password' name="password"></input>
          <br></br>
          <br></br>
          <button disabled={pending}>submit</button>
          <br></br>
          {
            data?.error &&<span style={{color:'red'}}>{data?.error}</span>
          }
          {
            data?.message&&<span style={{color:'green'}}>{data?.message}</span>
          }




        </form>
        <h3> name:{data?.name}</h3>
         <h3> password:{data?.password}</h3>

      </div>
  )
}

export default App
