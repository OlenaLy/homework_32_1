import React from "react";
import { Container, Typography, Divider, Grid, ListItemText } from "@mui/material";

const resumeData = {
    name: 'Олена Литвиненко',
    title: 'Trainee Frontend Developer',
    location: 'Київ, Україна',
    mail: 'lena.litvinen4ik@gmail.com',
    phone: '+38 050 48 050 32',
    description: 'Шукаю позицію де можу рости та вчитися',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'MUI', 'Git'],
    expirience: [
        {
            role: 'Волонтер',
            company: 'БФ Могутність України',
            period: '2023-2025',
            responsibilities: ' ведення документації по логістиці товару, закупки, ведення складу, поштові відпраки'
        },
        {
            role: 'адміністратор систем (відділ захисту інформації)',
            company: 'ТОВ «Корпорація «Агро-Союз»',
            period: '2004-2015',
            responsibilities: 'Керування правами доступу користувачів, технічна підтримка та модерація контенту'
        }
    ],
    education: [
        {
            degree: 'Front-end Pro',
            school: 'Hillel',
            period: 'червень-жовтень 2025'
        },
        {
            degree: 'JavaScript Start',
            school: 'Hillel',
            period: 'травень 2025'
        },
        {
            degree: 'Інформаційно керовані системи і технології',
            school: 'Харківський Національний Університет Радіоелектроніки',
            period: '2000-2006'
        },
        {
            degree: 'Прикладна математика',
            school: 'Дніпропетровський коледж автоматики і телемеханіки',
            period: '1996-2000'
        }
    ],
    links: {
        linkedin: 'https://www.linkedin.com/in/olena-lytvynenko-bb250b9b/',
        github: 'https://github.com/OlenaLy'
    }
  };
  
  export default function Home() {
    return (
        <Container  maxWidth="sm" >
            <Typography variant="h4" color="primary" sx={{ fontWeight: 700, mt:2,  mb: 2 }}>{resumeData.name}</Typography>
            <Typography variant="h6" color="primary" sx={{ mb: 3 }}>{resumeData.title}</Typography>
            <Typography variant="body1"color="primary" sx={{ mb: 3 }}>{resumeData.description}</Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" color="primary" sx={{ fontWeight: 700, mb: 1 }}>Навички</Typography>
            
            <Grid container spacing={1}>
                {resumeData.skills.map((s, i) => (
                    <Grid key={i}>
                        <ListItemText>{s}</ListItemText>
                    </Grid>
                ))}
            </Grid>
        </Container>

    )
  }