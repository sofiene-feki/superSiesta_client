import React from "react";
import { ImCross } from "react-icons/im";
import { useDispatch } from "react-redux";
import {
  decreaseQuantity,
  deleteItem,
  drecreaseQuantity,
  increaseQuantity,
} from "../../redux/orebiSlice";
import { PencilIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { BiEditAlt } from "react-icons/bi";

const ItemCard = ({ item }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-7 mb-4 border py-2">
      {/* Image + Title */}
      <div className="flex flex-row md:flex-row items-start md:items-center gap-4 md:col-span-2 ml-4">
        {/* Image + Cross Icon */}
        <div className="relative w-32 h-32 shrink-0">
          <img
            className="w-full h-full object-contain" // or object-cover
            src={item?.media?.find((item) => item.type === "image")?.src}
            alt="productImage"
          />
          <div className="flex absolute top-1 right-1 gap-1">
            <BiEditAlt
              onClick={() =>
                navigate(`/product/${item.slug}`, {
                  state: {
                    from: "edit-cart",
                    cartItemId: item._id, // optional if you want to match/update cart
                  },
                })
              }
              className="w-8 h-8 text-primeColor hover:text-yellow-500 duration-300 cursor-pointer bg-white rounded-full p-2 shadow-md"
            />

            <ImCross
              onClick={() => dispatch(deleteItem(item._id))}
              className="w-8 h-8 text-primeColor hover:text-red-500 duration-300 cursor-pointer bg-white rounded-full p-2 shadow-md"
            />
          </div>
        </div>

        {/* Title and mobile-only details */}
        <div className="flex flex-col gap-2">
          <h1 className="text-md md:font-titleFont font-semibold">
            {item.Title}
          </h1>

          {/* Color */}
          {(item.selectedColor || (item.colors && item.colors.length > 0)) && (
            <div className="flex md:hidden text-xs font-semibold gap-1">
              <span className="text-gray-500">Color:</span>
              <span>{item.selectedColor?.label || item.colors[0]?.label}</span>
            </div>
          )}

          {/* Size */}
          {/* Size */}
          {(item.selectedSize || (item.sizes && item.sizes.length > 0)) && (
            <div className="flex md:hidden text-xs font-semibold gap-1">
              <span className="text-gray-500">Size:</span>
              <span>{item.selectedSize?.label || item.sizes[0]?.label}</span>
            </div>
          )}

          <div className="w-full flex md:hidden bg-clip-text drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)] md:w-1/5 font-titleFont font-bold text-xl">
            {(item.quantity * Number(item.price)).toLocaleString("fr-TN")},000
            <span className="text-[12px] text-[#767676] font-normal relative -top-1">
              TND
            </span>
          </div>
        </div>
      </div>

      {/* Other Info */}
      <div className="col-span-1 md:col-span-5 flex flex-col md:flex-row md:items-center justify-between gap-2 px-4">
        {/* Price - hidden on mobile */}
        <div className="hidden md:block w-full md:w-1/5 text-lg font-semibold">
          ${item.price}
        </div>

        {/* Quantity - visible on all screens */}
        <div className="w-full md:w-1/5 mt-4 md:mt-0 flex items-center gap-3 text-lg">
          <span
            onClick={() => dispatch(decreaseQuantity({ _id: item._id }))}
            className="w-6 h-6 bg-gray-100 text-2xl flex items-center justify-center hover:bg-gray-300 cursor-pointer duration-300 border border-gray-300"
          >
            -
          </span>
          <p>{item.quantity}</p>
          <span
            onClick={() => dispatch(increaseQuantity({ _id: item._id }))}
            className="w-6 h-6 bg-gray-100 text-2xl flex items-center justify-center hover:bg-gray-300 cursor-pointer duration-300 border border-gray-300"
          >
            +
          </span>
        </div>

        {/* Color - hidden on mobile */}
        <div className="hidden md:block w-full md:w-1/5 text-lg font-semibold">
          {item.selectedColor?.label || (item.colors && item.colors[0]?.label)}
        </div>

        {/* Size - hidden on mobile */}
        <div className="hidden md:block w-full md:w-1/5 text-lg font-semibold">
          {item.selectedSize?.label || (item.sizes && item.sizes[0]?.label)}
        </div>

        {/* Total - hidden on mobile */}
        <div className="hidden md:block w-full md:w-1/5 font-titleFont font-bold text-lg">
          ${item.quantity * item.price}
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
