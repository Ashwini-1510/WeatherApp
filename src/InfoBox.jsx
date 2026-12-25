import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

import CardActionArea from '@mui/material/CardActionArea';
import "./InfoBox.css";


export default function InfoBox({info}){
    const INIT_URl="https://plus.unsplash.com/premium_photo-1733317236155-b0e1a2930f37?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
     
    let COLD_URL="https://plus.unsplash.com/premium_photo-1669990950563-8b31d8ed237b?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

     let HOT_URL="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
     
     let RAIN_URL="https://media.istockphoto.com/id/2183276741/photo/dark-overcast-sky-with-heavy-rain-and-lightning-intense-weather-phenomenon.jpg?s=1024x1024&w=is&k=20&c=fBP6-JtiMSw_8hEdwTv19rnCtza8pYzb7KcgXnUuSqs="; 
    return (
       
    <div className="InfoBox"><h2>weather Info-{info.weather}</h2>
    <div className='CardContainer'>
         <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
          image={
            info.humidity>80
            ?RAIN_URL
            :info.temp>15
            ?HOT_URL
            :COLD_URL
          }
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}{
            info.humidity >80
            ?<ThunderstormIcon/>
            :info.temp >15
            ?<SunnyIcon/>
            :<AcUnitIcon/> 
            }
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            <p>Temperature = {info.temp}&deg;C</p>
            <p> MAx Temp = {info.tempMax}&deg;C</p>
            <p>Min Temp = {info.tempMin}&deg;C</p>
            <p>Humidity = {info.humidity}&deg;C</p>
            <p>The Weather can be described as {info.weather} and feelslike = {info.feelslike}&deg;C</p>
             
          </Typography>
        </CardContent>
      </CardActionArea>
     
    </Card>
     </div>
    </div>

    );
}