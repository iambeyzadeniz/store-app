import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/NavBar";
import { Container } from "@mui/material";
import { ToastContainer } from "react-toastify";

function MainLayout() {
  return (
    <div className="container">
      <ToastContainer position="bottom-right" theme="colored" />
      <Navbar />
      <Container sx={{ mt: 3 }}>
        <Outlet />
      </Container>
    </div>
  );
}

export default MainLayout;
