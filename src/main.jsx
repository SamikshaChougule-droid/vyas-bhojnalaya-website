import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles.css';
import Layout from './shared.jsx';
import Home from './pages/Home.jsx';
import Menu from './pages/Menu.jsx';
import Story from './pages/Story.jsx';
import Gallery from './pages/Gallery.jsx';
import Visit from './pages/Visit.jsx';

function App(){return <BrowserRouter><Layout><Routes>
  <Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu/>}/><Route path="/our-story" element={<Story/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/visit" element={<Visit/>}/>
</Routes></Layout></BrowserRouter>}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
