import React, { useEffect, useState } from "react";
import ProductForm from "../../components/forms/productForm/index";
import { useLocation, useParams } from "react-router-dom";
import { getProduct } from "../../functions/product";
import { Helmet } from "react-helmet-async";

const initialState = {
  Title: "",
  Description: "",
  Price: 0,
  Image: "",
  Quantity: 0,
  sold: 0,
  Brand: "",
  Category: "",
  subCategory: "",
  ficheTech: [{ label: "", value: "" }],
  pdf: "",
  video: "",
  colors: [],
  sizes: [],
  media: [], // <-- new array for images/videos
};

const ProductUpdate = () => {
  const { slug } = useParams();
  const location = useLocation();
  const productFromState = location.state?.product || initialState;
  const [product, setProduct] = useState(productFromState);
  const [startEdit, setStartEdit] = useState(false);

  const gettheProduct = () => {
    getProduct(slug).then((res) => {
      const productData = res.data;
      const baseUrl = "http://localhost:8000";

      const formatUrl = (path) => `${baseUrl}${path.replace(/\\/g, "/")}`;

      // Fix single media URLs
      if (productData.Image) {
        productData.Image = formatUrl(productData.Image);
      }
      if (productData.video) {
        productData.video = formatUrl(productData.video);
      }
      if (productData.pdf) {
        productData.pdf = formatUrl(productData.pdf);
      }

      // Fix all URLs inside media array
      if (productData.media && Array.isArray(productData.media)) {
        productData.media = productData.media.map((item) => ({
          ...item,
          src: formatUrl(item.src),
        }));
      }

      setProduct(productData);
      console.log(productData, "Product data loaded");
    });
  };

  useEffect(() => {
    gettheProduct();
  }, [slug]);

  return (
    <>
      <Helmet>
        <title>{product.Title} | Chemical Ink Company</title>
        <meta name="description" content={product.Description} />
        <meta property="og:title" content={product.Title} />
        <meta property="og:description" content={product.Description} />
        <meta property="og:image" content={product.Image} />
      </Helmet>
      <ProductForm
        product={product}
        setProduct={setProduct}
        startEdit={startEdit}
        setStartEd={setStartEdit}
      />
    </>
  );
};

export default ProductUpdate;
