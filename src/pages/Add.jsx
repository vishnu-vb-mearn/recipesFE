import axios from 'axios'
import React from 'react'

import { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button, Typography } from '@mui/material';
import TextareaAutosize from '@mui/material/TextareaAutosize';


const Add = () => {
    
    const [data,setData] = useState({
            name : "",
            cuisine : "",
            type : "",
            ingredients : "",
            making : "",
            img : ""
        })
        

        
    const addBtn = async ()=>{
        try {
            let apiResponse = await axios.post("https://recipebe-ubf3.onrender.com/Recipes",data)
            if(apiResponse.status===201){
                
                alert('succesfully added')
            }else{
                alert('error occured in adding recipe')
            }
 
            
        } catch (error) {
            console.log(error);
            alert('api calling failed')
            
            
        }
    }
     
  return (
     <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch',mx:3,mt:3 } }}
      noValidate
      autoComplete="off"
    >
        <Typography>Name :</Typography>
      <TextField onChange={(e)=>setData({...data,name:e.target.value})} id="outlined-basic" label="name" variant="outlined" />
        <Typography>Type :</Typography>

      <TextField  onChange={(e)=>setData({...data,type:e.target.value})} id="outlined-basic" label="veg or non-veg" variant="outlined" />
        <Typography>Cuisine :</Typography>

      <TextField  onChange={(e)=>setData({...data,cuisine:e.target.value})} id="outlined-basic" label="cuisine" variant="outlined" />
      <Typography>Ingredients :</Typography>

      <TextField  onChange={(e)=>setData({...data,ingredients:e.target.value})} id="outlined-basic" label="ingredients" variant="outlined" />
      <Typography>Image :</Typography>

      <TextField  onChange={(e)=>setData({...data,img:e.target.value})} id="outlined-basic" label="img url" variant="outlined" />
      <Typography>How to make :</Typography>
      <TextareaAutosize
       onChange={(e)=>setData({...data,making:e.target.value})}
      aria-label="minimum height"
      minRows={3}
      placeholder="Making"
      sx={{ width: '400px' }}
      className='border border-black'

    />
    <Button onClick={addBtn} sx={{bgcolor:'green',color:'white'}}>Add</Button>


      
    </Box>
  )
}

export default Add