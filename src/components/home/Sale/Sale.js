import React from "react";
import { Link } from "react-router-dom";
import {
  saleImgOne,
  saleImgTwo,
  saleImgThree,
  medico,
  protege,
  relax,
  oreiller,
  tendres,
  consommable,
  ricoh1,
  ricoh2,
  ricoh3,
  pantum1,
  pantum2,
  pantum3,
} from "../../../assets/images/index";

const Sale = () => {
  return (
    <div className="py-20 flex flex-col lg:flex-row items-center justify-between gap-10">
      {/* Image Sections */}
      <div className="flex flex-col gap-10 w-full lg:w-2/3">
        <div className="bg-transparent drop-shadow-lg  cursor-pointer rounded-lg overflow-hidden">
          <div className="flex gap-2 md:gap-4">
            {/* First Image */}
            <div className="relative group w-1/2 h-[320px] overflow-hidden rounded-lg">
              <img
                src={protege}
                alt="Photocopieur 1"
                className="w-full h-full object-cover cursor-pointer shadow-md transform transition-transform duration-300 ease-in-out group-hover:scale-105 rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end justify-start p-4">
                <p className="text-white text-sm md:text-lg font-semibold transition duration-300 group-hover:underline group-hover:text-[#87a736]">
                  Découvrir notre collection →
                </p>
              </div>
            </div>

            {/* Second Image */}
            <div className="relative group w-1/2 h-[320px] cursor-pointer overflow-hidden rounded-lg">
              <img
                src={oreiller}
                alt="Photocopieur 2"
                className="w-full h-full object-cover cursor-pointer shadow-md transform transition-transform duration-300 ease-in-out group-hover:scale-105 rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end justify-start p-4">
                <p className="text-white text-sm md:text-lg font-semibold transition duration-300 group-hover:underline group-hover:text-[#87a736]">
                  Découvrir notre collection
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Imprimantes Section */}
        <div className="bg-transparent drop-shadow-lg shadow-lg rounded-lg overflow-hidden">
          <div className="flex gap-2 md:gap-4">
            {/* First Image */}
            <div className="relative group w-1/2 h-[320px] overflow-hidden  cursor-pointer rounded-lg">
              <Link to="category/Relax" className="w-full h-full">
                <img
                  src={relax}
                  alt="Photocopieur 1"
                  className="w-full h-full object-cover cursor-pointer shadow-md transform transition-transform duration-300 ease-in-out group-hover:scale-105 rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end justify-start p-4">
                  <p className="text-white text-sm md:text-lg font-semibold transition duration-300 group-hover:underline group-hover:text-[#87a736]">
                    Découvrir notre collection
                  </p>
                </div>
              </Link>
            </div>

            {/* Second Image */}
            <div className="relative group w-1/2 h-[320px]  cursor-pointer overflow-hidden rounded-lg">
              <Link to="category/Medico" className="w-full h-full">
                <img
                  src={medico}
                  alt="Photocopieur 2"
                  className="w-full h-full object-cover cursor-pointer shadow-md transform transition-transform duration-300 ease-in-out group-hover:scale-105 rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end justify-start p-4">
                  <p className="text-white text-sm md:text-lg font-semibold transition duration-300 group-hover:underline group-hover:text-[#87a736]">
                    Découvrir notre collection
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Photocopieur Section */}
      </div>

      {/* Consommable Section */}
      <div className="relative group shadow-lg rounded-lg bg-white w-full lg:w-1/3 flex flex-col text-left text-black drop-shadow-lg cursor-pointer overflow-hidden">
        <div className="flex-grow rounded-lg flex  items-center justify-center">
          <Link to="category/Tendresse" className="w-full h-full">
            <img
              src={tendres}
              alt="Consommable"
              className="object-cover h-[680px] w-full shadow-md transform transition-transform duration-300 ease-in-out group-hover:scale-105 rounded-lg"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end justify-start p-4">
              <p className="text-white text-sm md:text-lg font-semibold transition duration-300 group-hover:underline group-hover:text-[#87a736]">
                Découvrir notre collection
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sale;
