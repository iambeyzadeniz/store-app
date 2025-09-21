import React from "react";

import { AppBar, Badge, Box, Button, IconButton, Toolbar } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link, NavLink } from "react-router";
import { useCartContext } from "../context/CartContext";
import { itIT } from "@mui/material/locale";
import { useSelector } from "react-redux";
function Navbar() {
  const links = [
    { title: "Home", to: "/" },
    { title: "Products", to: "/products" },
    { title: "Error", to: "/errors" },
  ];
  const authLinks = [
    { title: "Login", to: "/login" },
    { title: "Register", to: "/register" },
  ];
  const { cart } = useSelector((state) => state.cart);
  const itemCount = cart?.cartItems.reduce(
    (total, item) => total + item.product.quantity,
    0
  );

  return (
    <AppBar position="static" sx={{ backgroundColor: "secondary.light" }}>
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
          <IconButton color="inherit" aria-label="menu" sx={{ mr: 2 }}>
            <StorefrontIcon />
          </IconButton>
          {links.map((link) => (
            <Button
              key={link.to}
              component={NavLink}
              to={link.to}
              color="inherit"
            >
              {link.title}
            </Button>
          ))}
        </Box>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            component={Link}
            to="/cart"
            size="large"
            edge="start"
          >
            <Badge badgeContent={itemCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          {authLinks.map((link) => (
            <Button
              key={link.to}
              component={NavLink}
              to={link.to}
              color="inherit"
            >
              {link.title}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
