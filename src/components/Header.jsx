import { Box } from '@mui/material'
import React from 'react'
import AppBar from '@mui/material/AppBar';
import { BiSolidFoodMenu } from "react-icons/bi";

import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';



const Header = () => {
  return (
    <Box>
        <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar className='flex gap-2'>
            <BiSolidFoodMenu style={{fontSize:20}} />

          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Recipe Management
          </Typography>
          <Button as={Link} to={'/'} color="inherit">Home</Button>
          <Button as={Link} to={'/fav'} color="inherit">Fav</Button>
          <Button as={Link} to={'/add'} color="inherit">Add</Button>
        </Toolbar>
      </AppBar>
    </Box>
    </Box>
  )
}

export default Header