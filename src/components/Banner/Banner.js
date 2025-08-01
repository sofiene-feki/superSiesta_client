import React, { useState, useEffect, Suspense, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "tailwindcss/tailwind.css";
import {
  CameraIcon,
  DocumentCheckIcon,
  NoSymbolIcon,
  ShieldCheckIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import {
  createSliderImage,
  getSliderImages,
  removeSliderImage,
} from "../../functions/slider";
import { useSelector } from "react-redux";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import {
  Iso14001,
  Iso45001,
  Iso9001,
  logo_supersiesta,
} from "../../assets/images";

const CustomSlide = ({ image, openModal, user }) => (
  <div className="relative z-99">
    <img src={image} alt="Slide" className="w-full h-76 object-cover" />
    {user && (
      <button
        className="flex z-1 bg-white bg-opacity-90 text-black p-2 rounded cursor-pointer shadow-testShadow absolute bottom-2 right-2 hover:bg-opacity-100"
        onClick={openModal}
      >
        <CameraIcon
          className="block h-4 w-4 mr-1 md:h-6 md:w-6 "
          aria-hidden="true"
        />
        <span className="font-bold text-xs md:text-base">
          Ajouter une photo
        </span>
      </button>
    )}
  </div>
);

const Modal = ({
  isOpen,
  onClose,
  images,
  onImageChange,
  onImageDelete,
  onImageAdd,
  onSave,
  user,
}) => {
  useEffect(() => {
    // Block scrolling when the modal is open
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      // Ensure scrolling is reset when the component is unmounted
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    user && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg relative w-11/12 max-w-lg mx-auto overflow-y-auto max-h-full">
          <h2 className="text-xl font-semibold mb-4">Manage Photos</h2>
          <div className="space-y-4">
            {images.map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={image.image}
                  alt={`Slide ${index}`}
                  className="w-full h-auto object-cover border-2 border-black"
                />

                <button
                  className="flex items-center absolute top-2 right-2 p-1 bg-white  text-red-500 rounded cursor-pointer drop-shadow-xl hover:bg-gray-100 transition duration-300"
                  onClick={() => onImageDelete(image._id)}
                >
                  <TrashIcon className="block h-4 w-4 " aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <input
              type="file"
              onChange={onImageAdd}
              className="border border-gray-300 p-2 w-full"
            />
          </div>
          <div className="flex justify-end mt-4 space-x-4">
            <button
              onClick={onClose}
              className="flex items-center p-2 bg-white text-black rounded cursor-pointer shadow-md hover:bg-gray-300 transition duration-300"
            >
              <NoSymbolIcon className="block h-6 w-6 mr-1" aria-hidden="true" />
              <span className="font-bold">Annuler</span>
            </button>
            <button
              className="flex items-center p-2 bg-blue-500 text-white rounded cursor-pointer shadow-md hover:bg-blue-600 transition duration-300"
              onClick={onSave}
            >
              <DocumentCheckIcon
                className="block h-6 w-6 mr-1"
                aria-hidden="true"
              />
              <span className="font-bold">Sauvegarder</span>
            </button>
          </div>
        </div>
      </div>
    )
  );
};

const Banner = () => {
  const [images, setImages] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingImages, setPendingImages] = useState([...images]);
  const user = useSelector((state) => state.orebi.userInfo);

  const openModal = () => {
    setPendingImages([...images]);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleImageChange = (event, index) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const updatedImages = [...pendingImages];
        updatedImages[index].imgSrc = reader.result;
        setPendingImages(updatedImages);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const fetchSliderImages = async () => {
      try {
        const response = await getSliderImages();
        const formattedImages = response.data.map((image) => {
          const imageUrl = `https://api.cic-tn.store${image.image.replace(
            /\\/g,
            "/"
          )}`;
          console.log("Formatted Image URL:", imageUrl); // Log to verify URL
          return { ...image, image: imageUrl };
        });
        setImages(formattedImages);
      } catch (error) {
        console.error("Error fetching slider images:", error);
      }
    };
    fetchSliderImages();
  }, []);

  const handleImageDelete = async (id) => {
    try {
      await removeSliderImage(id);
      setPendingImages(pendingImages.filter((image) => image._id !== id));
      setImages(images.filter((image) => image._id !== id));
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  };

  const handleImageAdd = async (event) => {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("sliderImage", file);

      try {
        const response = await createSliderImage(formData);
        setPendingImages([...pendingImages, response.data]);
      } catch (error) {
        console.error("Error adding image:", error);
      }
    }
  };
  const handleSave = () => {
    setImages([...pendingImages]);
    closeModal();
  };

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    fade: true,
    lazyLoad: "ondemand",
    customHeight: "36rem", // Height for mobile screens

    responsive: [
      {
        breakpoint: 576,
        settings: {
          dots: true,
          adaptiveHeight: true,
          arrows: false,
          customHeight: "36rem", // Height for mobile screens
        },
      },
    ],
  };

  function MatelasModel(props) {
    const { scene } = useGLTF("/matelaTendresse.glb");
    const ref = useRef();

    // Add rotation animation
    useFrame(() => {
      if (ref.current) {
        ref.current.rotation.y += 0.003; // slow rotation
      }
    });

    useEffect(() => {
      // Set initial camera position if needed
      if (props.camera) {
        props.camera.position.set(0, 2, 4);
        props.camera.lookAt(0, 0, 0);
      }
    }, [props.camera]);

    return <primitive ref={ref} object={scene} scale={1.5} {...props} />;
  }

  return (
    <div className="flex flex-col-reverse md:flex-row  justify-between mx-1  md:mx-6 shadow-testShadow rounded-lg bg-white">
      {/* Left Text */}
      <div className="w-full md:w-1/2 text-gray-800 mt-0 md:mt-6 ml-2 md:ml-12 space-y-0 md:space-y-2  mb-4 md:mb-8">
        <div className="text-left space-y-0 md:space-y-2">
          <h2
            className="text-3xl md:text-7xl font-eras bg-gradient-to-r from-[#27297c] to-[#27297c] 
                 text-transparent bg-clip-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] 
                 animate-fade-up duration-[1200ms] ease-out"
          >
            Super Siesta
          </h2>
          <h2
            className="text-3xl md:text-7xl font-eras bg-gradient-to-r from-[#27297c] to-[#27297c] 
                 text-transparent bg-clip-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] 
                 animate-fade-up duration-[1200ms] ease-out delay-[300ms]"
          >
            Sommeil plaisir,
          </h2>
          <h2
            className="text-3xl md:text-7xl font-eras  bg-gradient-to-r from-[#27297c] to-[#27297c] 
                 text-transparent bg-clip-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] 
                 animate-fade-up duration-[1200ms] ease-out delay-[600ms]"
          >
            Sommeil Hygiène
          </h2>
        </div>
        <div className="flex items-center flex-wrap gap-4 text-base text-gray-800 leading-relaxed py-4">
          {/* Garantie Badge */}
          <span
            className="inline-block px-2 py-2 text-white font-semibold"
            style={{
              transform: "skewX(-10deg)",
              backgroundColor: "#d1dc26",
            }}
          >
            <span style={{ transform: "skewX(10deg)", display: "flex" }}>
              <ShieldCheckIcon className="w-6 h-6 " />
              Garantie 10 ans
            </span>
          </span>

          {/* ISO Logos with Labels */}
          <div className="flex gap-2">
            <div className="flex flex-col items-center text-[10px] text-gray-600">
              <img className="w-8 h-auto" src={Iso14001} alt="ISO 14001" />
              <span>ISO 14001</span>
            </div>
            <div className="flex flex-col items-center text-[10px] text-gray-600">
              <img className="w-8 h-auto" src={Iso45001} alt="ISO 45001" />
              <span>ISO 45001</span>
            </div>
            <div className="flex flex-col items-center text-[10px] text-gray-600">
              <img className="w-8 h-auto" src={Iso9001} alt="ISO 9001" />
              <span>ISO 9001</span>
            </div>
          </div>
        </div>

        <button className="mt-6 px-6 py-3 bg-[#87a736] hover:bg-[#6c8a2a] text-white font-semibold rounded-md shadow-xl transition">
          Explorer les Matelas
        </button>
      </div>

      {/* Right: Logo + 3D Model */}
      <div className="w-full md:w-1/2 flex flex-col space-y-4 items-center">
        {/* Logo */}
        <img
          src={logo_supersiesta}
          alt="Super Siesta Logo"
          className="w-64 md:w-80 mt-2"
        />

        {/* 3D Model Canvas */}
        <div className="w-[300px] md:w-[500px] h-[200px] md:4-[300px] ">
          <Canvas camera={{ position: [4, 1.5, 0], fov: 30 }}>
            <ambientLight intensity={2} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <Suspense fallback={null}>
              <MatelasModel />
            </Suspense>
            <OrbitControls enableZoom />
          </Canvas>
        </div>
      </div>
    </div>
  );
};

export default Banner;
