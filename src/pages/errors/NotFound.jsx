import React from "react";
import { Alert, Button, Paper, Typography } from "@mui/material";
import { Link } from "react-router";

function NotFound() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4">Not Found Error</Typography>{" "}
      <Alert severity="error">Aradığınız kaynak bulunamadı</Alert>
      <Button
        component={Link}
        to="/"
        variant="contained"
        color="secondary"
        sx={{ mt: 2 }}
      >
        AnaSayfa
      </Button>
    </Paper>
  );
}

export default NotFound;
