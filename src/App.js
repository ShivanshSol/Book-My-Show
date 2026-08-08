import React from "react";
import "./App.css";
import { Routes, Route } from "react-router-dom";

//react slick carousel css files
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import HomePage from "./Pages/HomePage";
import MoviePage from "./Pages/MoviePage";
import PlaysPage from "./Pages/PlayPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/movie/:id" element={<MoviePage />} />
      <Route path="/plays" element={<PlaysPage />} />
    </Routes>
  );
}

export default App;
