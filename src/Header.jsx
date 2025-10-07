import React from "react";
import { Link } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';

import PrintIcon  from '@mui/icons-material/Print';

export default function Header() {
    const handlePrint = () => {
        window.print();
    };
    return (
        <ButtonGroup variant="outlined" aria-label="Basic button group">
            <Button component={Link} to="/">Головна</Button>
            <Button component={Link} to="/todo">ToDo</Button>
            <Button component={Link} to="/swapi">SWAPI</Button>
            <Button aria-description="PrintIcon" onClick={handlePrint} ><PrintIcon /></Button>
        </ButtonGroup>
    )
}

