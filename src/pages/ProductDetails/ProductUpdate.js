import React, { useEffect, useState } from "react";
import ProductForm from "../../components/forms/productForm";
import { useParams, useLocation } from "react-router-dom";
import { getProduct, updateProduct } from "../../functions/product";
import { toast } from "react-toastify";

const initialState = {
  Title: "",
  Description: "",
  Price: 0,
  Image: "",
  Quantity: 0,
  sold: 0,
  color: "",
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
  const [startEdit, setStartEdit] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getTheProduct = () => {
      getProduct(slug).then((res) => {
        const productData = res.data;
        const baseUrl = "http://localhost:8000";

        const formatUrl = (path) =>
          path ? `${baseUrl}${path.replace(/\\/g, "/")}` : "";

        productData.Image = formatUrl(productData.Image);
        productData.video = formatUrl(productData.video);
        productData.pdf = formatUrl(productData.pdf);

        if (Array.isArray(productData.media)) {
          productData.media = productData.media.map((item) => ({
            ...item,
            src: formatUrl(item.src),
          }));
        }

        if (Array.isArray(productData.sizes)) {
          productData.sizes = productData.sizes.map((s) => ({
            label: s.label ?? "",
            price: s.price ?? "",
            _id: s._id ?? Math.random().toString(36),
          }));
        }

        setProduct(productData);
        console.log(productData, "Product data loaded");
      });
    };
  }, [slug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();

    // Exclude fields that need special handling
    const excludeKeys = [
      "ficheTech",
      "pdf",
      "media",
      "video",
      "Image",
      "sizes",
      "colors",
      "imageFile",
      "newImageFile",
    ];

    // Append all basic fields (primitive strings/numbers)
    for (const key in product) {
      if (!excludeKeys.includes(key) && product[key] !== undefined) {
        formData.append(key, product[key]);
      }
    }

    // ✅ Safely append complex fields
    formData.append("ficheTech", JSON.stringify(product.ficheTech || []));
    formData.append("colors", JSON.stringify(product.colors || []));
    formData.append("sizes", JSON.stringify(product.sizes || []));

    // ✅ Image logic (new image, or reset image to null)
    if (product.newImageFile) {
      formData.append("imageFile", product.newImageFile);
    } else if (product.imageFile === null) {
      formData.append("imageFile", "null");
    }

    // ✅ Append optional files
    if (product.pdf) formData.append("pdf", product.pdf);
    if (product.video) formData.append("video", product.video);

    // ✅ Append media files (new uploads or existing ones)
    if (Array.isArray(product.media)) {
      product.media.forEach((item) => {
        if (item.file) {
          formData.append("mediaFiles", item.file); // new uploads
        } else if (item.src) {
          formData.append("existingMedia[]", item.src); // existing media
        }
      });
    }

    try {
      const res = await updateProduct(slug, formData);
      toast.success(`"${res.data.Title}" has been updated.`);
      console.log("Update formData:", formData.media);
    } catch (err) {
      console.error("Update error:", err);
      toast.error(err.response?.data?.err || "Erreur lors de la mise à jour");
    }

    setLoading(false);
  };

  return (
    <>
      <ProductForm
        product={product}
        setProduct={setProduct}
        handleSubmit={handleSubmit}
        startEdit={startEdit}
        loading={loading}
      />
    </>
  );
};

export default ProductUpdate;
