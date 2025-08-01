import React, { useState } from "react";
import ProductForm from "../../components/forms/productForm";
import { productCreate } from "../../functions/product";
import { toast } from "react-toastify";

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

const ProductCreate = () => {
  const [product, setProduct] = useState(initialState);
  const [startEdit, setStartEdit] = useState(true);
  const [imagePreview, setImagePreview] = useState(""); // State for image preview
  const [videoPreview, setVideoPreview] = useState(""); // State for video preview
  const [pdfPreview, setPdfPreview] = useState(""); // State for PDF preview
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();

    // Append all fields except arrays/files/media (handle separately)
    for (const key in product) {
      if (
        key !== "ficheTech" &&
        key !== "pdf" &&
        key !== "video" &&
        key !== "media" && // updated here: no more 'Image'
        key !== "colors" &&
        key !== "sizes"
      ) {
        formData.append(key, product[key]);
      }
    }

    // JSON-stringify array fields
    formData.append("ficheTech", JSON.stringify(product.ficheTech || []));
    formData.append("colors", JSON.stringify(product.colors || []));
    formData.append("sizes", JSON.stringify(product.sizes || []));

    // Append media files individually
    if (product.media && product.media.length > 0) {
      product.media.forEach((item, index) => {
        if (item.file) {
          // Append file with a unique key, e.g. 'mediaFiles[0]'
          formData.append(`mediaFiles`, item.file);
        } else if (item.src) {
          // If no file, but src is URL string (e.g. existing image on server)
          // You might send the src URL or the file name depending on backend needs
          formData.append(`existingMedia[]`, item.src);
        }
      });
    }

    // Append pdf and video files (if they are files)
    if (product.pdf && product.pdf instanceof File)
      formData.append("pdf", product.pdf);
    if (product.video && product.video instanceof File)
      formData.append("video", product.video);

    try {
      const res = await productCreate(formData);
      console.log("Response:", res);
      toast.success(`"${res.data.Title}" is created`);
      // window.location.reload();
    } catch (err) {
      toast.error(err.response?.data?.err || "Error creating product");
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
        imagePreview={imagePreview} // Pass imagePreview to the form
        setImagePreview={setImagePreview} // Pass setImagePreview to the form
        videoPreview={videoPreview} // Pass videoPreview to the form
        setVideoPreview={setVideoPreview} // Pass setVideoPreview to the form
        pdfPreview={pdfPreview} // Pass pdfPreview to the form
        setPdfPreview={setPdfPreview} // Pass setPdfPreview to the form
        loading={loading}
      />
    </>
  );
};

export default ProductCreate;
