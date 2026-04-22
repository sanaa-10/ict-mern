import { Button } from '@mui/material'
import React, {useState } from 'react'

const NAME=()=>{
var[a,seta]=useState()

     const submit1= ()=>{
     seta("React")   
     }
     const submit2=()=>{
        seta("java script")
     }
     const submit3=()=>{
        seta("html")
     }
     return (
        <div>
        <br/><br/>
        <h1>welcome to{a}</h1>
        <Button variant='contained' color='warning'onClick={submit1}>React</Button>&nbsp;&nbsp;
            <Button variant='contained' color='error'onClick={submit2}>Javascript</Button>&nbsp;&nbsp;
         <Button variant='contained' color='primary'onClick={submit3}>html</Button>&nbsp;&nbsp;
        </div>
    )
}
export default NAME
