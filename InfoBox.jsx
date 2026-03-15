import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import "./InfoBox.css"
    
    export default function InfoBox({ info }) {
        const INIT_URL = "https://media.istockphoto.com/id/471298483/photo/sunny-bright-blue-sky-with-clouds.webp?a=1&b=1&s=612x612&w=0&k=20&c=bQY86z-QGmg8B2N0xp--biH_pqPipNm50d4-yvjTxgg="
        const Hot_URL = "https://images.unsplash.com/photo-1600931842703-882bf46cb17e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        const COLD_URL = "https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        const RAIN_URL = "https://images.unsplash.com/photo-1558409057-bbe679023136?q=80&w=1637&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        return (
            <div className="InfoBox">
            <div className='cardContainer'>   
                <Card sx={{ maxWidth: 345 }}>
        <CardMedia
            sx={{ height: 140 }}
            image={
                info.humidity > 80 
                ? RAIN_URL 
                : info.temp > 15 
                ? Hot_URL
                : COLD_URL
            }
            title="green iguana"
        />
        <CardContent>
            <Typography gutterBottom variant="h5" component="div">
                {info.city}  {
                info.humidity > 80 
                ? <ThunderstormIcon /> 
                : info.temp > 15 
                ? <WbSunnyIcon />
                : <AcUnitIcon />
                }   
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
            <p>Temperature = {info.temp}&deg;C</p>
            <p>Humidity = {info.humidity}%</p>
            <p>Min Temp = {info.tempMin}&deg;C</p>
            <p>Max Temp = {info.tempMax}&deg;C</p>
            <p>The weather can described as <i>{info.weather}</i> and feels like <strong>{info.feelsLike}&deg;C</strong></p>
            </Typography>
        </CardContent>
        </Card>
        </div> 
        </div>
        )
    }