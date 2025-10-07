import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import { GitHub, LinkedIn, MailOutline } from '@mui/icons-material';

export default function Footer(){
    return (
        <Box sx={{ mt:2, py: 2, textAlign: 'center', bgcolor: 'grey.100'}}>
            <Typography variant="body2" color="#1976d2">Контакти:</Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 1 }}>
                <IconButton href="mailto:lena.litvinen4ik@gmail.com" color="primary"><MailOutline /></IconButton>
                <IconButton href="https://www.linkedin.com/in/olena-lytvynenko-bb250b9b/" target="_blank" color="primary"><LinkedIn /></IconButton>
                <IconButton href="https://github.com/OlenaLy" target="_blank" color="primary"><GitHub /></IconButton>
            </Box>
            <Typography variant="caption"color="#1976d2" >© {new Date().getFullYear()} Олена Литвиненко</Typography>
</Box>

    )
}