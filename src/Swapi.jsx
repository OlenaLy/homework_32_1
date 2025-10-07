import React from "react";
import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";

import axios from "axios";

export default function Swapi() {
    const [data, setData] = React.useState([]);
    
    
    React.useEffect(() => {
        axios.get('https://swapi.dev/api/people').then(res => setData(res.data.results));
    }, []);
    
    
    return (
        <Container  maxWidth="sm">
            <Typography color="primary" variant="h5" sx={{ mb: 2, mt:2 }}>SWAPI персонажі</Typography>
             <List>
                {data.map((person, index) => (
                    <ListItem key={index} divider>
                        <ListItemText primary={person.name} secondary={`Стать: ${person.gender}, Рік народження: ${person.birth_year}`} />
                    </ListItem>
                ))}
            </List>
        </Container>
    );
    }