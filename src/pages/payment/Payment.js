import React, { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";
import { useSelector } from "react-redux";
import { CreditCardIcon } from "@heroicons/react/24/outline";
import { createOrder } from "../../functions/order";

const Payment = () => {
  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [adresse, setAdresse] = useState("");
  const [phone, setPhone] = useState("");

  const products = useSelector((state) => state.orebi.products);

  // ========== Error Messages Start here ============
  const [errClientName, setErrClientName] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errAdresse, setErrAdresse] = useState("");
  const [errPhone, setErrPhone] = useState("");

  // ========== Error Messages End here ==============
  const [successMsg, setSuccessMsg] = useState("");

  const handleName = (e) => {
    setClientName(e.target.value);
    setErrClientName("");
  };
  const handleEmail = (e) => {
    setEmail(e.target.value);
    setErrEmail("");
  };
  const handleAdresse = (e) => {
    setAdresse(e.target.value);
    setErrAdresse("");
  };
  const handlePhone = (e) => {
    setPhone(e.target.value);
    setErrPhone("");
  };

  // ================= Email Validation start here =============
  const emailValidation = (email) => {
    return String(email)
      .toLowerCase()
      .match(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i);
  };

  const tunisianPhoneValidation = (phone) => {
    return String(phone).match(/^(?:\+216|00216)?[24593]\d{7}$/);
  };
  // ================= Email Validation End here ===============

  const handlePost = async (e) => {
    e.preventDefault();

    let valid = true;

    if (!clientName) {
      setErrClientName("Enter your Name");
      valid = false;
    }

    if (!adresse) {
      setErrAdresse("Enter your Adresse");
      valid = false;
    }

    if (!email) {
      setErrEmail("Enter your Email");
      valid = false;
    } else if (!emailValidation(email)) {
      setErrEmail("Enter a Valid Email");
      valid = false;
    }

    if (!phone) {
      setErrPhone("Enter your Phone number");
      valid = false;
    } else if (!tunisianPhoneValidation(phone)) {
      setErrPhone("Enter a Valid Phone number");
      valid = false;
    }

    if (!valid) return;

    try {
      const payload = {
        clientName,
        adresse,
        email,
        phone,
        products: products.map((p) => ({
          product: p._id,
          Title: p.Title,
          price: p.price,
          quantity: p.quantity,
          selectedColor: p.selectedColor,
          selectedSize: p.selectedSize,
        })),
      };

      const res = await createOrder(payload); // API call to backend

      console.log("Order submitted successfully:", payload);

      setSuccessMsg(
        `Thank you dear ${clientName}, your order has been received. A confirmation email will be sent to ${email}.`
      );
    } catch (error) {
      console.error("Order submission error:", error);
      // You could show an error message to the user here
    }
  };

  return (
    <div>
      <div className="max-w-container mx-auto px-4">
        <Breadcrumbs
          title="Finaliser votre commande"
          //prevLocation={prevLocation}
        />
      </div>

      <div className="max-w-container mx-auto px-4 grid md:grid-cols-2 gap-8">
        <div>
          {successMsg ? (
            <p className="pb-20 w-96 font-medium text-green-500">
              {successMsg}
            </p>
          ) : (
            <form
              className="pb-20  shadow-lg rounded-xl p-6 md:p-8"
              onSubmit={handlePost}
            >
              <h1 className="font-titleFont font-semibold text-md md:text-2xl">
                Informations personnelles
              </h1>
              <div className="w-auto h-auto py-6 flex flex-col gap-6">
                <div>
                  <p className="text-base font-titleFont font-semibold px-2">
                    Nom
                  </p>
                  <input
                    onChange={handleName}
                    value={clientName}
                    className="w-full py-1 border-b-2 px-2 text-base font-medium placeholder:font-normal placeholder:text-sm outline-none focus-within:border-primeColor"
                    type="text"
                    placeholder="Entrez votre nom ici"
                    name="from_name"
                  />
                  {errClientName && (
                    <p className="text-red-500 text-sm font-titleFont font-semibold mt-1 px-2 flex items-center gap-1">
                      <span className="text-sm italic font-bold">!</span>
                      {errClientName}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-base font-titleFont font-semibold px-2">
                    Adresse de livraison *
                  </p>
                  <input
                    onChange={handleAdresse}
                    value={adresse}
                    className="w-full py-1 border-b-2 px-2 text-base font-medium placeholder:font-normal placeholder:text-sm outline-none focus-within:border-primeColor"
                    type="text"
                    placeholder="Entrez votre email ici"
                    name="form_adresse"
                  />
                  {errAdresse && (
                    <p className="text-red-500 text-sm font-titleFont font-semibold mt-1 px-2 flex items-center gap-1">
                      <span className="text-sm italic font-bold">!</span>
                      {errAdresse}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-base font-titleFont font-semibold px-2">
                    Téléphone *
                  </p>
                  <input
                    onChange={handlePhone}
                    value={phone}
                    className="w-full py-1 border-b-2 px-2 text-base font-medium placeholder:font-normal placeholder:text-sm outline-none focus-within:border-primeColor"
                    type="phone"
                    placeholder="Entrez votre email ici"
                    name="form_phone"
                  />
                  {errPhone && (
                    <p className="text-red-500 text-sm font-titleFont font-semibold mt-1 px-2 flex items-center gap-1">
                      <span className="text-sm italic font-bold">!</span>
                      {errPhone}
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-base font-titleFont font-semibold px-2">
                    Email
                  </p>
                  <input
                    onChange={handleEmail}
                    value={email}
                    className="w-full py-1 border-b-2 px-2 text-base font-medium placeholder:font-normal placeholder:text-sm outline-none focus-within:border-primeColor"
                    type="email"
                    placeholder="Entrez votre email ici"
                    name="form_email"
                  />
                  {errEmail && (
                    <p className="text-red-500 text-sm font-titleFont font-semibold mt-1 px-2 flex items-center gap-1">
                      <span className="text-sm italic font-bold">!</span>
                      {errEmail}
                    </p>
                  )}
                </div>
                <button
                  onClick={handlePost}
                  className=" h-10 flex items-center justify-center gap-2 rounded-lg bg-green-600 text-white font-semibold font-titleFont tracking-wide transition-colors duration-200 hover:bg-black"
                >
                  <CreditCardIcon className="h-5 w-5" aria-hidden="true" />
                  <span>Confirmer ma commande</span>
                </button>
              </div>
            </form>
          )}
        </div>
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 w-full  max-w-2xl mx-auto">
          <h1 className="text-md md:text-2xl font-bold text-gray-800 mb-6">
            Détails de la commande
          </h1>

          <div className="space-y-4">
            {products.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between border-b pb-3"
              >
                <div className="flex-1">
                  <p className="text-sm sm:text-base font-medium text-gray-700">
                    {item.Title}
                  </p>
                </div>
                <div className="text-sm sm:text-base font-semibold text-gray-800">
                  ${item.price} × {item.quantity}
                </div>
              </div>
            ))}

            <div className="pt-4 ">
              <p className="text-lg font-bold text-gray-900 flex justify-between">
                <span>Total :</span>
                <span>
                  $
                  {products
                    .reduce(
                      (total, item) => total + item.price * item.quantity,
                      0
                    )
                    .toFixed(2)}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
