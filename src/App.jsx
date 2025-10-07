import React from "react";
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Header from "./Header";
import Home from "./Home";
import Footer from "./Footer";
import Todo from "./Todo";
import Swapi from "./Swapi";
import './App.css';

const theme = createTheme({
  palette: { mode: 'light', primary: { main: '#1976d2' } },
  typography: { fontFamily: 'Inter, Roboto, sans-serif' },
  });
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter basename="/homework_32_1">
      {/* <Router> */}
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/swapi" element={<Swapi />} />
          </Routes>
        <Footer />
      {/* </Router> */}
      </BrowserRouter>
    </ThemeProvider>
    )
  }