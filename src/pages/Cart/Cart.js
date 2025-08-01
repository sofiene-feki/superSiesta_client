import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";
import { resetCart } from "../../redux/orebiSlice";
import { emptyCart, imageNotFound } from "../../assets/images/index";
import ItemCard from "./ItemCard";
import { getProducts } from "../../functions/product";
import {
  ArrowUturnLeftIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";

const Cart = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.orebi.products);
  const [totalAmt, setTotalAmt] = useState("");
  // const [products, setProducts] = useState([]);
  const [shippingCharge, setShippingCharge] = useState("");

  const navigate = useNavigate();

  // const preloadImage = (url) => {
  //   return new Promise((resolve) => {
  //     const img = new Image();
  //     img.src = url;
  //     img.onload = () => resolve({ url, success: true });
  //     img.onerror = () => resolve({ url, success: false });
  //   });
  // };

  // const gettheProducts = async () => {
  //   //setLoading(true);
  //   try {
  //     const res = await getProducts();
  //     const productData = res.data.products;
  //     const baseUrl = "https://api.cic-tn.store";

  //     const formatUrl = (path) => `${baseUrl}${path.replace(/\\/g, "/")}`;

  //     const formattedProducts = await Promise.all(
  //       productData.map(async (product) => {
  //         const formattedProduct = { ...product };
  //         const imageUrl = formatUrl(product.Image || "");
  //         const videoUrl = formatUrl(product.video || "");
  //         const pdfUrl = formatUrl(product.pdf || "");

  //         // Preload image and update the URL based on its loading status
  //         const { success } = await preloadImage(imageUrl);
  //         formattedProduct.Image = success ? imageUrl : imageNotFound;
  //         formattedProduct.video = product.video ? videoUrl : null;
  //         formattedProduct.pdf = product.pdf ? pdfUrl : null;

  //         return formattedProduct;
  //       })
  //     );

  //     setProducts(formattedProducts);
  //   } catch (error) {
  //     console.error("Failed to fetch products", error);
  //     // Optionally, you can set an error state to display a message to the user
  //   } finally {
  //     //setLoading(false);
  //   }
  // };

  useEffect(() => {
    console.log(products);
  }, []);

  useEffect(() => {
    let price = 0;

    products.map((item) => {
      price += item.price * item.quantity;
      return price;
    });
    setTotalAmt(price);
  }, [products]);
  useEffect(() => {
    if (totalAmt <= 200) {
      setShippingCharge(30);
    } else if (totalAmt <= 400) {
      setShippingCharge(25);
    } else if (totalAmt > 401) {
      setShippingCharge(20);
    }
  }, [totalAmt]);
  return (
    <div className="max-w-container mx-auto px-4">
      <Breadcrumbs title="Cart" />
      {products.length > 0 ? (
        <div className="pb-20">
          <div className="w-full h-20 bg-[#F5F7F7] text-primeColor hidden lgl:grid grid-cols-7 place-content-center px-6 text-lg font-titleFont font-semibold">
            <h2 className="col-span-2">Product</h2>
            <h2>Price</h2>
            <h2>Quantity</h2>
            <h2>couleur</h2>
            <h2>taille</h2>
            <h2>Sub Total</h2>
          </div>
          <div className="mt-5">
            {products.map((item) => (
              <div key={item._id}>
                <ItemCard item={item} />
              </div>
            ))}
          </div>
          <div className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-4 my-6">
            {/* Back to Shop */}
            <button
              onClick={() => navigate(-1)}
              className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 border border-green-500 text-green-600 rounded-lg shadow hover:bg-green-50 transition duration-200"
            >
              <ArrowUturnLeftIcon className="h-5 w-5" />
              <span className="text-sm font-medium">Continuer vos achats</span>
            </button>

            {/* Proceed to Checkout */}
            <Link to="/paymentgateway" className="w-full md:w-auto">
              <button className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition duration-200">
                <CreditCardIcon className="h-5 w-5" />
                <span className="text-lg font-bold">Passer à la caisse</span>
              </button>
            </Link>
          </div>

          <div className="flex flex-col mdl:flex-row justify-between border py-4 px-4 items-center gap-2 mdl:gap-0">
            <div className="flex items-center gap-4">
              <input
                className="w-44 mdl:w-52 h-8 px-4 border text-primeColor text-sm outline-none border-gray-400"
                type="text"
                placeholder="Coupon Number"
              />
              <p className="text-sm mdl:text-base font-semibold">
                Apply Coupon
              </p>
            </div>
            <p className="text-lg font-semibold">Update Cart</p>
          </div>
          <div className=" gap-4 flex justify-end mt-4">
            <div className="w-96 flex flex-col gap-4">
              <h1 className="text-2xl font-semibold text-right">Cart totals</h1>
              <div>
                <p className="flex items-center justify-between border-[1px] border-gray-400 border-b-0 py-1.5 text-lg px-4 font-medium">
                  Subtotal
                  <span className="font-semibold tracking-wide font-titleFont">
                    ${totalAmt}
                  </span>
                </p>
                <p className="flex items-center justify-between border-[1px] border-gray-400 border-b-0 py-1.5 text-lg px-4 font-medium">
                  Shipping Charge
                  <span className="font-semibold tracking-wide font-titleFont">
                    ${shippingCharge}
                  </span>
                </p>
                <p className="flex items-center justify-between border-[1px] border-gray-400 py-1.5 text-lg px-4 font-medium">
                  Total
                  <span className="font-bold tracking-wide text-lg font-titleFont">
                    ${totalAmt + shippingCharge}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col mdl:flex-row justify-center items-center gap-4 pb-20"
        >
          <div>
            <img
              className="w-80 rounded-lg p-4 mx-auto"
              src={emptyCart}
              alt="emptyCart"
            />
          </div>
          <div className="max-w-[500px] p-4 py-8 bg-white flex gap-4 flex-col items-center rounded-md shadow-lg">
            <h1 className="font-titleFont text-xl font-bold uppercase">
              Your Cart feels lonely.
            </h1>
            <p className="text-sm text-center px-10 -mt-2">
              Your Shopping cart lives to serve. Give it purpose - fill it with
              books, electronics, videos, etc. and make it happy.
            </p>
            <Link to="/shop">
              <button className="bg-primeColor rounded-md cursor-pointer hover:bg-black active:bg-gray-900 px-8 py-2 font-titleFont font-semibold text-lg text-gray-200 hover:text-white duration-300">
                Continue Shopping
              </button>
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Cart;
