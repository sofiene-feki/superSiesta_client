import React, { Suspense, useEffect, useState } from "react";
import Banner from "../../components/Banner/Banner";
import BannerBottom from "../../components/Banner/BannerBottom";
import BestSellers from "../../components/home/BestSellers/BestSellers";
import NewArrivals from "../../components/home/NewArrivals/NewArrivals";
import Sale from "../../components/home/Sale/Sale";
import YearProduct from "../../components/home/YearProduct/YearProduct";
import { useDispatch } from "react-redux";
import { setFilter, setViewMode } from "../../redux/orebiSlice";
import { bghome, homeBg } from "../../assets/images";

import metalTendresse from "../../assets/images/matelaTendresse.glb"; // Adjust the path as necessary
import { Dialog } from "@headlessui/react";

const svgStar = encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="gold" opacity="0.2">
    <path d="M12 2l2.92 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.08-1.01L12 2z" />
  </svg>
`);

const Home = () => {
  const dispatch = useDispatch();
  let [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    dispatch(setViewMode("grid"));
    dispatch(setFilter());
  }, [dispatch]);

  return (
    <div className="w-full mx-auto  relative">
      <div className="w-full mx-auto relative">
        <div
          className="fixed w-full h-full top-0 left-0 z-[-50]"
          style={{
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.9)), url(${bghome})`,
            backgroundAttachment: "fixed",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>
      </div>

      <div className="relative min-h-screen">
        <Banner />
        <Dialog
          open={false}
          onClose={() => setIsOpen(false)}
          className="relative z-50"
        >
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

          {/* Dialog Panel — right side drawer */}
          <div className="fixed inset-y-0 right-0 flex max-w-full">
            <Dialog.Panel className="w-[500px] sm:w-[200px] h-full bg-white shadow-xl p-6 overflow-y-auto">
              <Dialog.Title className="text-xl font-semibold mb-4">
                🛒 Complete your order
              </Dialog.Title>
              {/* Cart Details Content Goes Here */}
            </Dialog.Panel>
          </div>
        </Dialog>

        <BannerBottom />

        <div className="max-w-container mt-6 mx-auto px-4">
          <NewArrivals />
          <Sale />
          <BestSellers />
          <YearProduct />
        </div>
      </div>
    </div>
  );
};

export default Home;
