import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>Myapp</h3>&nbsp;&nbsp;
                <Link to="/">
                <Button variant='contained'color="success">Login</Button>
                </Link> &nbsp;&nbsp;
                <Link to="/s">
               <Button variant='contained'color="success">Signup</Button>
               </Link>&nbsp;&nbsp;
               <Link to="/state">
               <Button variant='contained'color='success'>Statebasics</Button>
               </Link>&nbsp;&nbsp;
               <Link to="/name">
               <Button variant='contained'color='success'>NAME</Button>
               </Link>&nbsp;&nbsp;
               <Link to="/api">
              <Button variant='contained'color='success'>API</Button>
               </Link>&nbsp;&nbsp;
             </Toolbar>
        </AppBar>
    </div>
  )
}

export default Navbar