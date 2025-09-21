import React, { useEffect, useState } from "react";
import ProductsList from "../components/ProductsList";
import Loading from "../components/Loading";
import requests from "../api/apiClient";

function Products() {
  const [loadedProducts, setLoadedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await requests.products.list();
        setLoadedProducts(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);
  if (loading) return <Loading message="Yükleniyor..." />;
  return <ProductsList products={loadedProducts} />;
}

export default Products;
