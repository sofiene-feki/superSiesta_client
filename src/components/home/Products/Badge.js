import React from "react";

const Badge = ({ text }) => {
  return (
    <div
      className="bg-blue-500 w-[120px] h-[35px] rounded-md shadow-md text-white bg-gradient-to-r from-red-500 via-orange-500 to-red-500 animate-pulse
 flex justify-center items-center text-base font-semibold hover:bg-blue-900 duration-300 cursor-pointer"
    >
      {text}
    </div>
  );
};

export default Badge;
