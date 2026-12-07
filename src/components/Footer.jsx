import { Box, Typography } from '@mui/material'
import React from 'react'

const Footer = () => {
  return (
    <>
    <Box className='bg-blue-400' sx={{display:'flex',flexDirection:'column', alignItems:'center'}}>
        <Typography variant='h6'>Recipe management app to manage recipes</Typography>
        <Box>
        <Typography variant='h6'>Designed and Built using React</Typography>
        
    </Box>
        
    </Box>
    
    </>
  )
}

export default Footer