import React from "react";
import { Alert, Button, Paper, Typography } from "@mui/material";
import { Link, useLocation } from "react-router";
function ServerError() {
  const { state } = useLocation();
  console.log(state);

  return (
    <Paper sx={{ p: 3 }}>
      {state?.error ? (
        <>
          <Typography variant="h4">
            {state.error.message} - {state.status}
          </Typography>{" "}
          <Alert severity="error">
            {state.error.details || "Bilinmeyen bir hata oluştu"}
          </Alert>
        </>
      ) : (
        <>
          <Typography variant="h4">Server Error</Typography>
          <Alert security="error">Bilinmeyen bir hata</Alert>
        </>
      )}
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

export default ServerError;
