import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import ProductItem from "../components/ProductItem";
import Loading from "../components/Loading";
import requests from "../api/apiClient";
import { useCartContext } from "../context/CartContext";
import { useDispatch, useSelector } from "react-redux";
import { addItemToCart, setCart } from "./cart/cartSlice";

function ProductsDetails() {
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  const { cart, status } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  console.log(cart);
  console.log(id);
  const cartItem = cart?.cartItems.find(
    (i) => i.product.productId == product?.id
  );
  console.log(cartItem);

  // function handleAddItem(productId) {
  //   setIsAdding(true);
  //   requests.cart
  //     .addItem(productId)
  //     .then((cart) => dispatch(setCart(cart)))
  //     .catch((error) => console.log(error))
  //     .finally(() => setIsAdding(false));
  // }

  function handleAddItem(productId) {
    dispatch(addItemToCart({ productId: productId }));
  }
  useEffect(() => {
    async function fetchProductsDetails() {
      try {
        const data = await requests.products.details(id);
        setProduct(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchProductsDetails();
  }, [id]);
  if (loading) return <Loading message="Yükleniyor..." />;
  if (!product) return <h1>Ürün Bulunamadı</h1>;
  return (
    <ProductItem
      product={product}
      handleAddItem={handleAddItem}
      cartItem={cartItem}
      isAdding={status === "pendingAddItem" + product.id}
    ></ProductItem>
  );
}

export default ProductsDetails;
