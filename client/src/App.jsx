import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menubar from "./Components/Menubar/Menubar";
import ManageCategories from "./pages/ManageCategories/ManageCategories";
import ManageItems from "./pages/ManageItems/ManageItems";
import ManageUsers from "./pages/ManageUsers/ManageUsers";
import Explore from "./pages/Explore/Explore";


function App() {
  return (
    <BrowserRouter>
      <Menubar />
      <Routes>
        <Route path="/dashboard" element={<h2>Dashboard Page</h2>} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/items" element={<ManageItems />} />
        <Route path="/category" element={<ManageCategories />} />
        <Route path="/users" element={<ManageUsers />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
