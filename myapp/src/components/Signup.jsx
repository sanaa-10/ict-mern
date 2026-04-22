import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup= () => {
  return (
    <div>
      <h1> signup page </h1>
    <TextField id="outlined-basic" label="name" variant="outlined"/><br></br>
    <TextField id="outlined-basic" label="phone no"  variant="outlined"/><br></br>
    <TextField id="outlined-basic" label="email id"  variant="outlined"/><br></br>
    <Button variant="contained">signup</Button><br></br>


    </div>
  )
}

export default Signup