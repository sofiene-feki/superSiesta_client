import React, { useEffect, useState } from "react";
import { BsSuitHeartFill } from "react-icons/bs";
import { GiReturnArrow } from "react-icons/gi";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineLabelImportant } from "react-icons/md";
import Image from "../../designLayouts/Image";
import Badge from "./Badge";
import { json, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../../redux/orebiSlice";
import { toast } from "react-toastify";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { imageNotFound } from "../../../assets/images";

const Product = (props) => {
  const dispatch = useDispatch();
  const { slug } = useParams();
  const viewMode = useSelector((state) => state.orebi.viewMode);
  useEffect(() => {
    console.log(props, "-----------------> props in Product component");
  }, []);

  const [wishList, setWishList] = useState([]);
  const navigate = useNavigate();
  const handleProductDetails = () => {
    navigate(`/product/${props.slug}`);
    console.log(props, "-----------------> slug");
  };

  const handleWishList = () => {
    toast.success("Product added to wish List");
    setWishList(wishList.push(props));
    //console.log(wishList);
  };

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        _id: props._id,
        Title: props.productName,
        quantity: 1,
        image: props.Image,
        badge: props.badge,
        colors: props.color,
        price: props.price,
        media: props.media,
        sizes: props.sizes,
        colors: props.colors,
        slug: props.slug,
      })
    );
  };

  const truncateString = (str, maxLength) => {
    if (str.length > maxLength) {
      return str.slice(0, maxLength) + " ...";
    }
    return str;
  };

  const maxLength = 18;

  const containerClass =
    viewMode === "grid"
      ? "w-full relative rounded-lg overflow-hidden group flex flex-col drop-shadow-xl"
      : "w-full flex gap-4 p-4 border-b bg-white shadow-lg rounded-lg cursor-pointer";
  const imageClass =
    viewMode === "grid"
      ? "w-full h-full relative overflow-hidden"
      : "w-1/3 h-full overflow-hidden rounded-lg";
  const detailsClass =
    viewMode === "grid"
      ? "w-full bg-white h-32 flex flex-col justify-between p-4"
      : "w-2/3 flex flex-col justify-center";

  const [activeIndex, setActiveIndex] = useState(0);

  // Prevent out-of-bounds or empty array error
  const activeItem = props.media?.length > 0 ? props.media[activeIndex] : null;

  return (
    <div className={containerClass}>
      <div className={imageClass}>
        {props.loading ? (
          <div class="shadow rounded-md p-4 max-w-sm w-full mx-auto">
            <div class="animate-pulse flex space-x-4">
              <div class="flex-1 space-y-6 py-1">
                <div class="h-48  bg-slate-100 rounded"></div>
              </div>
            </div>
          </div>
        ) : (
          <div onClick={handleProductDetails} className="w-full h-full">
            <Image
              className="w-full h-full object-cover"
              imgSrc={activeItem?.src || imageNotFound}
            />
            <div className="absolute top-4 left-4">
              {props.sold > 1 && <Badge text={`Promo -${props.sold}%`} />}
            </div>
          </div>
        )}
      </div>
      {props.loading ? (
        <div class=" p-4  w-full mx-auto">
          <div class="animate-pulse flex space-x-4">
            <div class="flex-1 space-y-6 py-1">
              <div class="h-4 bg-slate-100 rounded"></div>
              <div class="space-y-3">
                <div class="grid grid-cols-3 gap-4">
                  <div class="h-4 bg-slate-100 rounded col-span-1"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className={detailsClass}>
          <div className="max-w-80 py-2 flex flex-col gap-1 px-1">
            <div className="flex items-center justify-between font-titleFont">
              <h2 className="text-lg text-primeColor font-bold">
                {props.productName &&
                  truncateString(props.productName, maxLength)}
              </h2>
              <div className="flex items-center gap-2">
                <h2 className="text-lg text-primeColor font-bold">
                  {props.price}{" "}
                </h2>

                <span className="text-[10px] text-[#767676] relative -top-1">
                  TND
                </span>
              </div>{" "}
            </div>

            {viewMode === "list" && (
              <div>
                <p className="text-[#767676] text-[16px]">{props.des}</p>
              </div>
            )}
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2 px-5 py-2.5 mt-4 border-2 border-[#87a736] 
             bg-[#87a736] text-white font-semibold rounded-lg shadow-sm 
             hover:bg-[#87a736] hover:text-white transition duration-300 ease-in-out"
            >
              <ShoppingCartIcon
                className="block h-6 w-6 md:h-6 md:w-6 mr-1"
                aria-hidden="true"
              />
              Ajouter au panier
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
