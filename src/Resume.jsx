import React from "react";
import { Container, Paper, IconButton, Grid, Box } from '@mui/material';
import Header from "./Header";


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

function Resume (){
    <Container maxWidth="sm" sx={{ py: 4 }}>
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, position: 'relative'}}>
        <Header />
        <h1>more</h1>
    </Paper>
</Container>

}

export default Resume;