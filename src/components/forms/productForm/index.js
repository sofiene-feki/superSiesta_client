import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Field, Label, Select } from "@headlessui/react";
import {
  AdjustmentsVerticalIcon,
  CameraIcon,
  DocumentCheckIcon,
  DocumentPlusIcon,
  NoSymbolIcon,
  PlusIcon,
  ShoppingCartIcon,
  TrashIcon,
  VideoCameraIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import Breadcrumbs from "../../pageProps/Breadcrumbs";
import { noImage } from "../../../assets/images";
import { Colors, Brands, Categories, subCategory } from "./formOptions";
import { removeProduct } from "../../../functions/product";
import { toast } from "react-toastify";
import { getSubs } from "../../../functions/sub";
import { getCategories } from "../../../functions/Categories";
import { getbrands } from "../../../functions/brand";
import { addToCart, updateCartItem } from "../../../redux/orebiSlice";
import ReactImageMagnify from "react-image-magnify";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";

const ProductForm = ({
  product,
  setProduct,
  handleSubmit,
  startEdit,
  setStartEdit,
  loading,
  videoPreview,
  setVideoPreview,
  pdfPreview,
  setPdfPreview,
}) => {
  const [prevLocation, setPrevLocation] = useState("");
  const [productInfo, setProductInfo] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [subs, setSubs] = useState([]);

  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const dispatch = useDispatch();

  // const sizes = [
  //   { label: "190x80", price: "920,000 TND" },
  //   { label: "190x90", price: "995,000 TND" },
  //   { label: "190x120", price: "1,530,000 TND" },
  //   { label: "190x140", price: "1,580,000 TND" },
  //   { label: "190x160", price: "1,780,000 TND" },
  //   { label: "200x160", price: "1,980,000 TND" },
  //   { label: "200x180", price: "2,340,000 TND" },
  // ];

  // const colors = [
  //   { label: "Black", color: "bg-black" },
  //   { label: "White", color: "bg-white border" },
  //   { label: "Red", color: "bg-red-600" },
  //   { label: "Blue", color: "bg-blue-600" },
  //   { label: "Green", color: "bg-green-500" },
  // ];

  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [preview, setPreview] = useState(false);

  // Size handlers
  const addSize = () => setSizes([...sizes, { label: "", price: "" }]);
  const updateSize = (index, field, value) => {
    const updated = [...sizes];
    updated[index][field] = value;
    setSizes(updated);
  };
  const removeSize = (index) => setSizes(sizes.filter((_, i) => i !== index));

  // Color handlers
  const addColor = () =>
    setColors([...colors, { label: "", value: "#000000" }]);
  const updateColor = (index, field, value) => {
    const updated = [...colors];
    updated[index][field] = value;
    setColors(updated);
  };
  const removeColor = (index) =>
    setColors(colors.filter((_, i) => i !== index));

  useEffect(() => {
    loadCategories();
    loadBrands();
    loadSubs();
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0]);
  }, [product]);

  const loadCategories = () => {
    getCategories().then((res) => setCategories(res.data));
  };

  const loadBrands = () => {
    getbrands()
      .then((res) => {
        //  console.log(res.data); // Check if the data is correctly fetched
        setBrands(res.data);
      })
      .catch((err) => {
        console.error("Error fetching brands:", err);
        setBrands([]); // Fallback to empty array in case of error
      });
  };
  const loadSubs = () => {
    getSubs().then((s) => setSubs(s.data));
  };

  const user = useSelector((state) => state.orebi.userInfo);
  const [activeTab, setActiveTab] = useState("");
  const navigate = useNavigate();

  const handleEditClick = () => {
    navigate(`/admin/product-update/${product.slug}`, { state: { product } });
  };
  const handleCancelEdit = () => {
    navigate(-1);
  };

  const handleChangeProduct = (e, index, field, type) => {
    const { name, value } = e.target;

    setProduct((prevState) => {
      // Handle ficheTech array
      if (type === "ficheTech") {
        const updated = [...prevState.ficheTech];
        updated[index][field] = value;
        return { ...prevState, ficheTech: updated };
      }

      // Handle sizes array
      if (type === "sizes") {
        const updated = [...prevState.sizes];
        updated[index][field] = value;
        return { ...prevState, sizes: updated };
      }

      // Handle colors array
      if (type === "colors") {
        const updated = [...prevState.colors];
        updated[index][field] = value;
        return { ...prevState, colors: updated };
      }

      // Handle normal fields
      return { ...prevState, [name]: value };
    });
  };

  const handleAddFicheTech = () => {
    setProduct((prevState) => ({
      ...prevState,
      ficheTech: [...prevState.ficheTech, { label: "", value: "" }],
    }));
  };

  const handleDeleteFicheTech = (index) => {
    setProduct((prevState) => {
      const newFicheTech = prevState.ficheTech.filter((_, i) => i !== index);
      return {
        ...prevState,
        ficheTech: newFicheTech,
      };
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileType = file.type.split("/")[0]; // "image" or "video"

      if (fileType !== "image" && fileType !== "video") {
        alert("Please upload a valid image or video file.");
        return;
      }

      const mediaUrl = URL.createObjectURL(file);

      const newMediaItem = {
        type: fileType, // "image" or "video"
        src: mediaUrl,
        file: file, // store file for upload
      };

      // Update product media array
      setProduct((prevState) => ({
        ...prevState,
        media: [...(prevState.media || []), newMediaItem],
      }));

      // Update media state and active index if separate
      setMedia((prevMedia) => [...prevMedia, newMediaItem]);
      setActiveIndex(media.length); // Select the newly added media
      console.log(media, "New media item added");
    } else {
      alert("Please upload a valid image or video file.");
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "video/mp4") {
      const videoUrl = URL.createObjectURL(file);
      setVideoPreview(videoUrl);
      setProduct((prevState) => ({
        ...prevState,
        video: file,
      }));
    } else {
      alert("Please upload a valid Video file.");
    }
  };

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      const pdfUrl = URL.createObjectURL(file);
      setPdfPreview(pdfUrl);
      setProduct((prevState) => ({
        ...prevState,
        pdf: file,
      }));
    } else {
      alert("Please upload a valid PDF file.");
    }
  };

  const handleDeleteMediaImage = (imageId) => {
    setProduct((prevState) => ({
      ...prevState,
      media: prevState.media.filter((item) => item._id !== imageId),
    }));
    console.log(product.media, "Media item deleted");
  };

  const handleRemove = () => {
    // let answer = window.confirm('Delete');
    if (window.confirm("Delete")) {
      // console.log('send delete request', slug);
      removeProduct(product.slug)
        .then((res) => {
          toast.error(`${res.data.Title} is deleted`);
          navigate("/shop");
        })
        .catch((err) => {
          if (err.response.status === 400) toast.error(err.response.data);
          console.log(err);
        });
    }
  };

  // const tabs = [
  //   {
  //     id: "Fiche Technique",
  //     label: "Fiche Technique",
  //     content: (
  //       <div>
  //         {startEdit && (
  //           <div className="flex justify-end ">
  //             <button
  //               onClick={handleAddFicheTech}
  //               className="flex justify-end p-1 mb-1 bg-green-500 text-white rounded"
  //             >
  //               <PlusIcon className="block h-6 w-6 mr-1" />
  //               <span> Add New Item</span>
  //             </button>
  //           </div>
  //         )}

  //         <table className="table-auto w-full">
  //           <table className="min-w-full leading-normal">
  //             <tbody>
  //               {product?.ficheTech?.map((row, index) => (
  //                 <tr key={index} className="bg-gray-100">
  //                   <td className="border px-4 py-2 font-semibold">
  //                     {startEdit ? (
  //                       <input
  //                         type="text"
  //                         name={`ficheTech-label-${index}`} // Name to identify ficheTech changes
  //                         value={row.label} // Updated value reference
  //                         onChange={(e) =>
  //                           handleChangeProduct(e, index, "label")
  //                         }
  //                         className="font-semibold block w-full rounded-lg border-none bg-white py-1.5 px-3 text-sm/4 text-black focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
  //                       />
  //                     ) : (
  //                       <>{row.label}</>
  //                     )}
  //                   </td>
  //                   <td className="border px-4 py-2">
  //                     {startEdit ? (
  //                       <input
  //                         type="text"
  //                         name={`ficheTech-value-${index}`} // Name to identify ficheTech changes
  //                         value={row.value} // Updated value reference
  //                         onChange={(e) =>
  //                           handleChangeProduct(e, index, "value")
  //                         }
  //                         className="block w-full rounded-lg border-none bg-white py-1.5 px-3 text-sm/4 text-black focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
  //                       />
  //                     ) : (
  //                       <>{row.value}</>
  //                     )}
  //                   </td>
  //                   {startEdit && (
  //                     <td className="border align-middle text-center">
  //                       <button
  //                         onClick={() => handleDeleteFicheTech(index)}
  //                         className="bg-red-500 text-white rounded p-1 inline-block"
  //                       >
  //                         <TrashIcon className="h-4 w-4" />
  //                       </button>
  //                     </td>
  //                   )}
  //                 </tr>
  //               ))}
  //             </tbody>
  //           </table>
  //         </table>
  //       </div>
  //     ),
  //   },

  //   {
  //     id: "Video",
  //     label: "Video",
  //     content: (
  //       <div className="flex justify-start mt-3">
  //         {startEdit ? (
  //           <label className=" flex px-3 py-1 mb-1 bg-green-500 text-white rounded">
  //             <VideoCameraIcon
  //               className="block h-6 w-6 mr-1"
  //               aria-hidden="true"
  //             />
  //             <span className="font-bold ">Ajouter un video</span>
  //             <input
  //               type="file"
  //               accept="video/mp4"
  //               onChange={handleVideoChange}
  //               className="hidden"
  //             />
  //           </label>
  //         ) : (
  //           <div>
  //             {product.video && (
  //               <video width="560" height="315" controls>
  //                 <source src={product.video} type="video/mp4" />
  //                 Your browser does not support the video tag.
  //               </video>
  //             )}
  //           </div>
  //         )}
  //         {startEdit && product?.video && (
  //           <div className="flex justify-start items-center ml-2 text-sm text-gray-700">
  //             <span className="flex justify-start items-center ml-2 text-sm text-gray-700">
  //               {product.video.name}
  //             </span>
  //             <span name="video" onClick={() => handleReset("video")}>
  //               <XCircleIcon
  //                 className="block h-6 w-6 ml-1"
  //                 aria-hidden="true"
  //                 color="red"
  //                 cursor={"pointer"}
  //               />
  //             </span>
  //           </div>
  //         )}
  //       </div>
  //     ),
  //   },

  //   {
  //     id: "pdf",
  //     label: "Pdf produit",
  //     content: (
  //       <div className="flex justify-start mt-3">
  //         {startEdit ? (
  //           <label className="flex px-3 py-1 mb-1 bg-green-500 text-white rounded cursor-pointer">
  //             <DocumentPlusIcon
  //               className="block h-6 w-6 mr-1"
  //               aria-hidden="true"
  //             />
  //             <span className="font-bold">Ajouter un PDF</span>
  //             <input
  //               type="file"
  //               accept="application/pdf"
  //               onChange={handlePdfChange}
  //               className="hidden"
  //             />
  //           </label>
  //         ) : (
  //           <>
  //             {product.pdf && (
  //               <a
  //                 href={product.pdf}
  //                 target="_blank"
  //                 rel="noopener noreferrer"
  //                 download
  //                 className="text-blue font-medium"
  //               >
  //                 Brochure（Click to download）
  //               </a>
  //             )}
  //           </>
  //         )}

  //         {startEdit && product?.pdf && (
  //           <div className="flex justify-start items-center ml-2 text-sm text-gray-700">
  //             <span className="flex justify-start items-center ml-2 text-sm text-gray-700">
  //               {product.pdf.name}
  //             </span>
  //             <span name="pdf" onClick={() => handleReset("pdf")}>
  //               <XCircleIcon
  //                 className="block h-6 w-6 ml-1"
  //                 aria-hidden="true"
  //                 color="red"
  //                 cursor={"pointer"}
  //               />
  //             </span>
  //           </div>
  //         )}
  //       </div>
  //     ),
  //   },
  //   // Add more tabs as needed
  // ];

  // const availableTabs = tabs.filter((tab) => tab.content !== null);

  // if (availableTabs.length > 0 && activeTab === "") {
  //   setActiveTab(availableTabs[0].id);
  // }

  // const handleTabClick = (tabId) => {
  //   setActiveTab(tabId);
  // };

  const location = useLocation();
  const fromCart = location.state?.from === "edit-cart";
  const cartItemId = location.state?.cartItemId;

  useEffect(() => {
    setPrevLocation(location.pathname);
  }, [location]);

  const handleCartClick = () => {
    const payload = {
      Title: product.Title,
      quantity: 1,
      image: product.Image,
      badge: product.badge,
      colors: product.color,
      price: product.Price,
      media: product.media,
      selectedSize,
      selectedColor,
      slug: product.slug,
    };

    if (fromCart && cartItemId) {
      dispatch(updateCartItem({ _id: cartItemId, updatedData: payload }));
    } else {
      dispatch(addToCart({ _id: product._id, ...payload }));
    }

    navigate("/cart");
  };

  const highlightStyle = {
    color: "#d0121a",
    fontWeight: "bold",
  };

  const renderDescription = () => {
    if (!product.Description) return null;

    // Split only on "- " (dash followed by space) to avoid breaking words like "rendez-vous"
    const lines = product.Description.split(/-\s+/).filter(
      (line) => line.trim() !== ""
    );

    return (
      <ul className="list-none">
        {lines.map((line, i) => {
          // Highlight words between ** **
          const parts = line.split(/(\*\*.*?\*\*)/g).map((part, index) => {
            if (part.startsWith("**") && part.endsWith("**")) {
              return (
                <span key={index} style={highlightStyle}>
                  {part.replace(/\*\*/g, "")}
                </span>
              );
            }
            return <span key={index}>{part}</span>;
          });

          return (
            <li key={i} className="flex items-start">
              {/* Bullet point */}
              <span className="mr-2 text-lg">•</span>
              <span>{parts}</span>
            </li>
          );
        })}
      </ul>
    );
  };

  const discount = 5; // Fixed 5% discount
  const price = product?.Price || 0;
  const oldPrice = (price / (1 - discount / 100)).toFixed(2);
  const [media, setMedia] = useState([]); // not [{ type: "", src: "" }]
  const [activeIndex, setActiveIndex] = useState(0);

  // Prevent out-of-bounds or empty array error
  const activeItem =
    product?.media?.length > 0 ? product.media[activeIndex] : null;

  return (
    <div className="w-full mx-auto border-b-[1px] pb-4 border-b-gray-300">
      <div className="max-w-container mx-auto px-4 ">
        <div className="mt-2 mb-7">
          <Breadcrumbs prevLocation={prevLocation} title="" />
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4 h-full -mt-5 xl:-mt-8 pb-10 bg-gray-100 p-4">
          {/* Image Column */}
          <div className="h-full xl:col-span-5 relative shadow-md w-full max-h-[600px]">
            {/* Reset Button */}
            {startEdit && product?.media && (
              <span
                className="absolute top-3 right-3 w-6 h-6 z-10"
                role="button"
                aria-label="Reset Image"
                onClick={() => handleDeleteMediaImage(activeItem._id)}
              >
                <XCircleIcon className="h-6 w-6 text-red-600 cursor-pointer" />
              </span>
            )}

            <div className="flex flex-col gap-4 h-full">
              {/* Main Display */}
              {/* Main Display */}
              <div className="flex justify-center items-center bg-white rounded-md h-[400px] md:h-[500px] overflow-hidden">
                {activeItem?.type === "image" && activeItem?.src ? (
                  <InnerImageZoom
                    src={activeItem.src}
                    zoomSrc={activeItem.src}
                    zoomType="hover"
                    zoomPreload={true}
                    className="w-full h-full object-contain"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                    }}
                  />
                ) : (
                  <video
                    controls
                    src={activeItem?.src}
                    className="w-full h-full object-contain rounded-md"
                  />
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto px-2 pb-2 scrollbar-thin scrollbar-thumb-gray-400">
                {product?.media?.length > 0 &&
                  product.media.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`border-2 rounded-md p-1 cursor-pointer transition-transform duration-200 transform hover:scale-105 focus:outline-none ${
                        activeIndex === index
                          ? "border-blue-500"
                          : "border-transparent"
                      }`}
                      role="button"
                      aria-label={`Select media ${index + 1}`}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ")
                          setActiveIndex(index);
                      }}
                    >
                      {item.type === "image" ? (
                        <img
                          src={item.src}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-16 h-16 object-cover rounded-md"
                          loading="lazy"
                        />
                      ) : (
                        <div className="relative w-16 h-16">
                          <video
                            src={item.src}
                            className="w-full h-full object-cover rounded-md"
                            muted
                            preload="metadata"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-md">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-6 h-6 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <circle cx="12" cy="12" r="10" stroke="white" />
                              <path d="M10 8l6 4-6 4V8z" fill="white" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Upload Button */}
            {startEdit && (
              <label className="flex items-center bg-white text-black p-2 rounded-md cursor-pointer shadow absolute bottom-2 right-2 hover:bg-gray-200 transition">
                <CameraIcon className="h-5 w-5 mr-1" />
                <span className="font-semibold text-sm">Ajouter une photo</span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Form Column */}
          <div className="h-full w-full xl:col-span-7 xl:px-4 flex flex-col gap-2 justify-start mt-3">
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {startEdit ? (
                    <div className="mt-2">
                      <Field>
                        <Label className="text-sm/6 font-medium">Title</Label>

                        <input
                          type="text"
                          name="Title"
                          id="Title"
                          className="block w-[70%] rounded-lg border-none bg-white py-1.5 px-3 text-sm/4 text-black focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                          value={product?.Title}
                          onChange={handleChangeProduct}
                        />
                      </Field>
                    </div>
                  ) : (
                    <div className="flex-1 pr-4 space-y-1">
                      <h2 className="text-4xl font-semibold break-words bg-clip-text mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                        {product.Title}
                      </h2>
                      <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-sm md:text-xs mt-2">
                        {/* Stock and Shipping Info */}
                        <p className="text-gray-600 font-medium flex flex-wrap items-center">
                          <span className="mr-3">🟢 En Stock</span>
                          <span role="img" aria-label="livraison">
                            🚚 Livraison gratuite dans 24h
                          </span>
                        </p>

                        {/* Ratings */}
                        <div className="flex items-center flex-wrap mt-1 md:mt-0">
                          <p className="text-sm mr-2">(4.3)</p>
                          {/* Stars */}
                          {[...Array(4)].map((_, i) => (
                            <svg
                              key={i}
                              className="w-4 h-4 text-yellow-300 ms-1"
                              fill="currentColor"
                              viewBox="0 0 22 20"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                            >
                              <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                            </svg>
                          ))}
                          {/* Last star gray */}
                          <svg
                            className="w-4 h-4 ms-1 text-gray-300 dark:text-gray-500"
                            fill="currentColor"
                            viewBox="0 0 22 20"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                          >
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                          </svg>
                          <a
                            href="#"
                            className="text-blue-600 ml-3 text-xs underline"
                          >
                            73 avis
                          </a>
                        </div>
                      </div>

                      <hr />

                      <div className="flex flex-col items-start gap-1 py-3 text-right">
                        {typeof product.Price === "number" &&
                        product.sold > 0 ? (
                          <div className="flex items-start gap-1">
                            <h2 className="text-4xl bg-clip-text drop-shadow-[0_2px_4px_rgba(203,16,16,0.3)] text-red-600 font-bold leading-none">
                              {(
                                (product.sizes?.length > 0
                                  ? parseFloat(selectedSize?.price)
                                  : product.Price) -
                                ((product.sizes?.length > 0
                                  ? parseFloat(selectedSize?.price)
                                  : product.Price) *
                                  product.sold) /
                                  100
                              ).toFixed(3)}
                            </h2>
                            <span className="text-[15px] text-[#767676] relative -top-1">
                              TND
                            </span>
                          </div>
                        ) : (
                          <div className="flex items-start gap-1">
                            <h2 className="text-4xl bg-clip-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] text-primeColor font-bold leading-none">
                              {(product.sizes?.length > 0
                                ? parseFloat(selectedSize?.price)
                                : product.Price
                              ).toFixed(3)}
                            </h2>
                            <span className="text-[10px] text-[#767676] relative -top-1">
                              TND
                            </span>
                          </div>
                        )}

                        {/* Show original price if there's a discount */}
                        {typeof product.Price === "number" &&
                          product.sold > 0 && (
                            <div className="text-md text-[#767676] line-through">
                              {(product.sizes?.length > 0
                                ? parseFloat(selectedSize?.price)
                                : product.Price
                              ).toFixed(3)}
                              <span className="text-[10px] relative -top-1 ml-[1px]">
                                TND
                              </span>
                            </div>
                          )}
                      </div>
                    </div>
                  )}
                </div>
                {user && (
                  <div className="flex space-x-2">
                    {startEdit ? (
                      <>
                        <button
                          onClick={handleCancelEdit}
                          className="flex items-center p-2 bg-white text-black rounded cursor-pointer shadow-md hover:bg-gray-300 transition duration-300"
                        >
                          <NoSymbolIcon
                            className="block h-6 w-6 mr-1"
                            aria-hidden="true"
                          />
                          <span className="font-bold">Annuler</span>
                        </button>
                        <button
                          className="flex items-center p-2 bg-blue-500 text-white rounded cursor-pointer shadow-md hover:bg-blue-600 transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
                          onClick={handleSubmit}
                          disabled={loading} // Change to true to see the disabled state or use a dynamic condition
                        >
                          {loading ? (
                            <svg
                              aria-hidden="true"
                              role="status"
                              className="inline mr-2 w-4 h-4 text-gray-200 animate-spin dark:text-gray-600"
                              viewBox="0 0 100 101"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                                fill="currentColor"
                              ></path>
                              <path
                                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                                fill="#1C64F2"
                              ></path>
                            </svg>
                          ) : (
                            <DocumentCheckIcon
                              className="block h-6 w-6 mr-1"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-bold">Sauvegarder</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={handleEditClick}
                          className="flex items-center p-2 bg-white text-black rounded cursor-pointer shadow-md hover:bg-gray-300 transition duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed"
                          disabled={!product.slug}
                        >
                          <AdjustmentsVerticalIcon
                            className="block h-6 w-6 mr-1"
                            aria-hidden="true"
                          />
                          <span className="font-bold">Edit product</span>
                        </button>
                        <button
                          className="flex items-center p-2 bg-blue-500 text-white rounded cursor-pointer shadow-md hover:bg-blue-600 transition duration-300"
                          onClick={handleRemove} // Assuming you have a delete handler function
                        >
                          <TrashIcon
                            className="block h-6 w-6 mr-1"
                            aria-hidden="true"
                          />
                          <span className="font-bold">Delete product</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>

              <>
                {startEdit ? (
                  <Field>
                    <Label className="text-sm/6 font-medium">Description</Label>
                    <textarea
                      id="Description"
                      name="Description"
                      rows={3}
                      className="block w-[70%] px-3 rounded-md border-0 py-1.5   focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                      value={product?.Description}
                      onChange={handleChangeProduct}
                    />
                  </Field>
                ) : (
                  <>
                    <h3 className="text-lg font-semibold">Description :</h3>

                    <p className="text-base text-gray-600">
                      {renderDescription()}{" "}
                    </p>
                  </>
                )}

                {startEdit ? (
                  <>
                    {" "}
                    <Field>
                      <Label className="text-sm/6 font-medium">Quantity</Label>
                      <input
                        id="Quantity"
                        name="Quantity"
                        type="number"
                        className="block w-[50%] rounded-lg  bg-white py-1.5 px-3 text-sm/4 text-black focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                        value={product?.Quantity}
                        onChange={handleChangeProduct}
                      />
                    </Field>
                    <Field>
                      <Label className="text-sm/6 font-medium">Price</Label>
                      <input
                        id="Price"
                        name="Price"
                        type="number"
                        className="block w-[50%] rounded-lg  bg-white py-1.5 px-3 text-sm/4 text-black focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                        value={product?.Price}
                        onChange={handleChangeProduct}
                      />
                    </Field>
                    <div>
                      <h3 className="font-semibold">Sizes & Prices</h3>
                      {Array.isArray(product?.sizes) &&
                      product.sizes.length > 0 ? (
                        product.sizes.map((s, i) => (
                          <div key={s._id || i} className="flex gap-2 mt-2">
                            <input
                              type="text"
                              placeholder="Size (e.g., 190x80)"
                              value={s.label ?? ""}
                              onChange={(e) =>
                                handleChangeProduct(e, i, "label", "sizes")
                              }
                              className="border rounded p-2 flex-1"
                            />
                            <input
                              type="text"
                              placeholder="Price"
                              value={s.price ?? ""}
                              onChange={(e) =>
                                handleChangeProduct(e, i, "price", "sizes")
                              }
                              className="border rounded p-2 flex-1"
                            />
                            <button
                              onClick={() =>
                                setProduct((prev) => ({
                                  ...prev,
                                  sizes: prev.sizes.filter(
                                    (_, idx) => idx !== i
                                  ),
                                }))
                              }
                              className="bg-red-500 text-white px-2 rounded"
                            >
                              ✕
                            </button>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-400 italic mt-2">
                          No sizes found.
                        </p>
                      )}

                      <button
                        onClick={() =>
                          setProduct((prev) => ({
                            ...prev,
                            sizes: [
                              ...(prev.sizes || []),
                              { label: "", price: "" },
                            ],
                          }))
                        }
                        className="mt-2 bg-indigo-500 text-white px-4 py-1 rounded"
                      >
                        + Add Size
                      </button>
                    </div>
                    {/* Colors */}
                    <div>
                      <h3 className="font-semibold">Colors</h3>
                      {product?.colors?.map((c, i) => (
                        <div key={i} className="flex gap-2 mt-2 items-center">
                          <input
                            type="text"
                            placeholder="Color Name"
                            value={c.label}
                            onChange={(e) =>
                              handleChangeProduct(e, i, "label", "colors")
                            }
                            className="border rounded p-2 flex-1"
                          />
                          <input
                            type="color"
                            value={c.value}
                            onChange={(e) =>
                              handleChangeProduct(e, i, "value", "colors")
                            }
                            className="w-12 h-10 border rounded"
                          />
                          <button
                            onClick={() =>
                              setProduct((prev) => ({
                                ...prev,
                                colors: prev.colors.filter(
                                  (_, idx) => idx !== i
                                ),
                              }))
                            }
                            className="bg-red-500 text-white px-2 rounded"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() =>
                          setProduct((prev) => ({
                            ...prev,
                            colors: [
                              ...prev.colors,
                              { label: "", value: "#000000" },
                            ],
                          }))
                        }
                        className="mt-2 bg-indigo-500 text-white px-4 py-1 rounded"
                      >
                        + Add Color
                      </button>
                    </div>
                    <Field>
                      <Label className="text-sm/6 font-medium">Sold</Label>
                      <input
                        id="sold"
                        name="sold"
                        type="number"
                        className="block w-[50%] rounded-lg  bg-white py-1.5 px-3 text-sm/4 text-black focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                        value={product?.sold}
                        onChange={handleChangeProduct}
                      />
                    </Field>
                    <Field>
                      <Label className="text-sm/6 font-medium">Color</Label>
                      <select
                        id="color"
                        name="color"
                        value={product?.color}
                        onChange={handleChangeProduct}
                        className="block w-[50%] rounded-md  py-1.5 px-2  focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                      >
                        <option value="" disabled selected hidden>
                          Choose a color
                        </option>

                        {Colors.map((color) => (
                          <option key={color} value={color}>
                            {color}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field>
                      <Label className="text-sm/6 font-medium">Brand</Label>
                      <Select
                        id="Brand"
                        name="Brand"
                        value={product?.Brand || ""}
                        onChange={handleChangeProduct}
                        className="block w-[50%] rounded-md border-0 py-1.5 px-2 focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                      >
                        <option value="" disabled selected hidden>
                          Choose a Brand
                        </option>
                        {brands.map((brand) => (
                          <option key={brand._id} value={brand.name}>
                            {brand.name}
                          </option>
                        ))}
                      </Select>
                    </Field>
                    <Field>
                      <Label className="text-sm/6 font-medium">Category</Label>
                      <select
                        id="Category"
                        name="Category"
                        value={product?.Category || ""}
                        onChange={handleChangeProduct}
                        autoComplete="Category"
                        className="block w-[50%] rounded-md border-0 py-1.5 px-2 focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                      >
                        {/* Default option if no Category is selected */}
                        <option value="" disabled>
                          Choose a Category
                        </option>

                        {/* Dynamically render Category options */}
                        {categories.map((cat) => (
                          <option key={cat._id} value={cat.name}>
                            {" "}
                            {/* Use category name as value */}
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field>
                      <Label className="text-sm/6 font-medium">
                        Sub Category
                      </Label>
                      <select
                        id="subCategory"
                        name="subCategory"
                        value={product?.subCategory || ""}
                        onChange={handleChangeProduct}
                        autoComplete="subCategory"
                        className="block w-[50%] rounded-md border-0 py-1.5 px-2 focus:outline-none focus:ring focus:border-blue-300 transition duration-150 shadow-md"
                      >
                        {/* Default option if no subCategory is selected */}
                        <option value="" disabled>
                          Choose a subCategory
                        </option>

                        {/* Dynamically render subCategory options */}
                        {subs.map((sub) => (
                          <option key={sub._id} value={sub.name}>
                            {sub.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </>
                ) : (
                  <>
                    {" "}
                    <div className="space-y-6">
                      {/* Sizes */}
                      <div>
                        {product.sizes?.length > 0 && (
                          <h3 className="text-lg font-semibold mb-2">Taille</h3>
                        )}
                        <div className="grid grid-cols-3 gap-3 max-w-md">
                          {product?.sizes &&
                            product.sizes.map((size) => (
                              <label
                                key={size.label}
                                className={`cursor-pointer border rounded-lg px-2 py-3 text-center text-sm font-medium 
              transition-all ${
                selectedSize?.label === size.label
                  ? "border-indigo-500 text-indigo-600 bg-indigo-50"
                  : "border-gray-300 text-gray-800 hover:border-gray-400"
              }`}
                              >
                                <input
                                  type="radio"
                                  name="size"
                                  value={size.label}
                                  className="hidden"
                                  checked={selectedSize?.label === size.label}
                                  onChange={() => setSelectedSize(size)}
                                />
                                {size.label}{" "}
                                <span className=" text-xs text-gray-500">
                                  ({size.price} TND)
                                </span>
                              </label>
                            ))}
                        </div>
                      </div>

                      {/* Colors */}
                      <div>
                        {product.colors?.length > 0 && (
                          <h3 className="text-lg font-semibold mb-2">
                            Couleur
                          </h3>
                        )}
                        <div className="flex space-x-4">
                          {product.colors &&
                            product.colors.map((c) => (
                              <label
                                key={c.label}
                                className="flex flex-col items-center cursor-pointer"
                              >
                                <input
                                  type="radio"
                                  name="color"
                                  value={c.label}
                                  className="hidden"
                                  checked={selectedColor?.label === c.label}
                                  onChange={() => setSelectedColor(c)}
                                />
                                <span
                                  className={`w-8 h-8 rounded-full border-2 ${
                                    selectedColor?.label === c.label
                                      ? "ring-2 ring-indigo-500"
                                      : ""
                                  }`}
                                  style={{ backgroundColor: c.value }} // Use HEX value
                                ></span>
                                <span className="mt-1 text-xs">{c.label}</span>
                              </label>
                            ))}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleCartClick}
                      className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition duration-200"
                    >
                      <ShoppingCartIcon
                        className="block h-6 w-6 md:h-6 md:w-6 mr-1"
                        aria-hidden="true"
                      />{" "}
                      {fromCart
                        ? "Mettre à jour le panier"
                        : "Ajouter au panier"}
                    </button>
                  </>
                )}
              </>
            </div>
          </div>

          {/* Button Column */}
          {/* <div className='h-full w-full md:col-span-1 xl:col-span-1 flex items-start justify-end'>
            {user && (
              <div className='flex space-x-2'>
                {startEdit ? (
                  <>
                    <button
                      onClick={handleCancelEdit}
                      className='flex items-center p-2 bg-white text-black rounded cursor-pointer shadow-md hover:bg-gray-300 transition duration-300'
                    >
                      <NoSymbolIcon
                        className='block h-6 w-6 mr-1'
                        aria-hidden='true'
                      />
                      <span className='font-bold'>Annuler</span>
                    </button>
                    <button
                      className='flex items-center p-2 bg-blue-500 text-white rounded cursor-pointer shadow-md hover:bg-blue-600 transition duration-300'
                      onClick={handleSubmit}
                    >
                      <DocumentCheckIcon
                        className='block h-6 w-6 mr-1'
                        aria-hidden='true'
                      />
                      <span className='font-bold'>Sauvegarder</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleEditClick}
                      className='flex items-center p-2 bg-white text-black rounded cursor-pointer shadow-md hover:bg-gray-300 transition duration-300'
                    >
                      <AdjustmentsVerticalIcon
                        className='block h-6 w-6 mr-1'
                        aria-hidden='true'
                      />
                      <span className='font-bold'>Edit product</span>
                    </button>
                    <button
                      className='flex items-center p-2 bg-blue-500 text-white rounded cursor-pointer shadow-md hover:bg-blue-600 transition duration-300'
                      //onClick={handleDelete} // Assuming you have a delete handler function
                    >
                      <TrashIcon
                        className='block h-6 w-6 mr-1'
                        aria-hidden='true'
                      />
                      <span className='font-bold'>Delete product</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div> */}
        </div>

        {/* <div>
          {availableTabs.length > 0 && (
            <div>
              <div className=" space-x-4  pt-4">
                {availableTabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`${
                      activeTab === tab.id
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-800"
                    } py-2 px-4  focus:outline-none`}
                    onClick={() => handleTabClick(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="my-2">
                {availableTabs.map((tab) => (
                  <div
                    key={tab.id}
                    className={activeTab === tab.id ? "" : "hidden"}
                  >
                    {tab.content !== null ? (
                      <div>{tab.content}</div>
                    ) : (
                      <p>No content available</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div> */}
      </div>
    </div>
  );
};

export default ProductForm;
