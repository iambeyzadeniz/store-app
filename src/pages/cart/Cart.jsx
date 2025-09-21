import React, { useEffect, useState } from "react";
import requests from "../../api/apiClient";
import {
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { currencyTRY } from "../../utils/format";
import { Delete } from "@mui/icons-material";
import Loading from "../../components/Loading";
import { useCartContext } from "../../context/CartContext";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import { useDispatch, useSelector } from "react-redux";
import { addItemToCart, deleteItemFromCart, setCart } from "./cartSlice";
function Cart() {
  const { cart, status } = useSelector((state) => state.cart);

  const dispatch = useDispatch();

  if (!cart || cart.cartItems.length === 0) {
    return <Typography component="h4">Sepetinizde Ürün Yok</Typography>;
  }
  const subTotal = cart?.cartItems.reduce((acc, item) => {
    return acc + item.product.price * item.product.quantity;
  }, 0);

  // function handleAddItem(productId, id) {
  //   setStatus({ loading: true, id: id });
  //   requests.cart
  //     .addItem(productId)
  //     .then((cart) => dispatch(setCart(cart)))
  //     .catch((error) => console.log(error))
  //     .finally(() => setStatus({ loading: false, id: "" }));
  // }
  // function handleRemoveItem(productId, id, quantity = 1) {
  //   setStatus({ loading: true, id: id });
  //   requests.cart
  //     .deleteItem(productId, quantity)
  //     .then((cart) => dispatch(setCart(cart)))
  //     .catch((error) => console.log(error))
  //     .finally(() => setStatus({ loading: false, id: "" }));
  // }
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: 100 }}></TableCell>
            <TableCell>Ürün</TableCell>
            <TableCell sx={{ width: 100 }}>Fiyat</TableCell>
            <TableCell sx={{ width: 170 }}>Adet</TableCell>
            <TableCell sx={{ width: 100 }}>Toplam</TableCell>
            <TableCell sx={{ width: 50 }}></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {cart.cartItems.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <img
                  style={{ width: "100%" }}
                  src={`http://localhost:9000/images/${item.product.image}`}
                />
              </TableCell>
              <TableCell>{item.product.title}</TableCell>
              <TableCell>{currencyTRY.format(item.product.price)}</TableCell>
              <TableCell>
                <Button
                  onClick={() => {
                    dispatch(
                      addItemToCart({ productId: item.product.productId })
                    );
                  }}
                >
                  {status === "pendingAddItem" + item.product.productId ? (
                    <CircularProgress size="20px" />
                  ) : (
                    <AddCircleOutlineIcon />
                  )}
                </Button>

                {item.product.quantity}
                <Button
                  onClick={() => {
                    dispatch(
                      deleteItemFromCart({
                        productId: item.product.productId,
                        quantity: 1,
                        key: "single",
                      })
                    );
                  }}
                >
                  {status ===
                  "pendingDeleteItem" + item.product.productId + "single" ? (
                    <CircularProgress size="20px" />
                  ) : (
                    <RemoveCircleOutlineIcon />
                  )}
                </Button>
              </TableCell>
              <TableCell>
                {currencyTRY.format(item.product.quantity * item.product.price)}
              </TableCell>
              <TableCell>
                <Button
                  color="error"
                  onClick={() =>
                    dispatch(
                      deleteItemFromCart({
                        productId: item.product.productId,
                        quantity: item.product.quantity,
                        key: "all",
                      })
                    )
                  }
                >
                  {status ===
                  "pendingDeleteItem" + item.product.productId + "all" ? (
                    <CircularProgress size="20px" />
                  ) : (
                    <Delete />
                  )}
                </Button>
              </TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell align="right" colSpan={5}>
              Toplam :
            </TableCell>
            <TableCell align="right" colSpan={5}>
              {currencyTRY.format(subTotal)}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default Cart;
