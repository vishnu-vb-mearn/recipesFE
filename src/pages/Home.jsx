import { Box, Typography } from "@mui/material";
import * as React from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { FaHeart } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

const Home = () => {
  const [recipe, setRecipe] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await axios.get("https://recipebe-ubf3.onrender.com/Recipes");
      setRecipe(apiResponse.data);
      if (apiResponse.status == 200) {
        alert("successful");
      } else {
        alert("failed to fetch data");
      }
    } catch (error) {
      console.log(error);
      alert("api calling failed");
    }
  };
  const addFav = async () => {
    try {
      let apiResponse = await axios.post("https://recipebe-ubf3.onrender.com/Favourites",recipe);
      if (apiResponse.status == 200 || apiResponse.status == 201) {
        setRecipe(apiResponse.data);
        getData();
        alert("added to fav");
      } else {
        alert("failed to add");
      }
    } catch (error) {
      console.log(error);
      alert("api calling failed");
    }
  };
  return (
    <Box>
      <Typography
        variant="h5"
        className="text-red-600 flex justify-center"
        sx={{ m: 5 }}
      >
        Take a look at your recipes
      </Typography>
      <Box className="flex justify-center gap-4">
        {recipe?.map((each) => (
          <Card sx={{ maxWidth: 345, mt: 2, mb: 2, mx: 2 }}>
            <CardMedia
              component="img"
              height="194"
              image={each.img}
              alt="Paella dish"
            />
            <CardContent>
              <Typography>{each.name}</Typography>
              <Typography>{each.cuisine}</Typography>
              <Typography>{each.type}</Typography>
              <Typography>{each.ingredients}</Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {each.making}
              </Typography>
            </CardContent>
            <CardActions disableSpacing>
              <FaHeart onClick={addFav} />
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Home;
