import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrder, updateOrder } from "../../functions/order";
import { logo_supersiesta } from "../../assets/images";
import { PrinterIcon } from "@heroicons/react/24/outline";

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin] = useState(true); // simulate admin (replace with real auth logic)
  const [updating, setUpdating] = useState(false);
  const invoiceRef = useRef(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrder(id);
        setOrder(res.data);
      } catch (err) {
        console.error("Failed to fetch order:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setUpdating(true);
    try {
      await updateOrder(id, { status: newStatus });
      setOrder((prev) => ({ ...prev, status: newStatus }));
    } catch (err) {
      console.error("Failed to update status", err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="p-6">Chargement...</div>;
  if (!order) return <div className="p-6">Commande introuvable.</div>;

  return (
    <div
      className="max-w-4xl mx-auto my-20 bg-white p-8 shadow-md rounded-lg border border-gray-300 print:shadow-none print:p-0 print:rounded-none print:max-w-full print:text-black"
      ref={invoiceRef}
    >
      {/* Logo & Header */}
      <div className="flex items-center justify-between border-b pb-4 mb-4 print:border-none">
        <div className="flex items-center gap-4">
          <img
            src={logo_supersiesta}
            alt="Chemical Ink Logo"
            className="h-12 w-auto"
          />
        </div>
        <div className="text-right text-sm text-gray-600 print:text-black">
          <p>Réf #: {order._id}</p>
          <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Client Info */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Informations Client</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          <p>
            <span className="font-medium">Nom:</span> {order.clientName}
          </p>
          <p>
            <span className="font-medium">Téléphone:</span> {order.phone}
          </p>
          <p>
            <span className="font-medium">Email:</span> {order.email}
          </p>
          <p>
            <span className="font-medium">Adresse:</span> {order.adresse}
          </p>
          <p>
            <span className="font-semibold">Statut:</span>{" "}
            {isAdmin ? (
              <select
                className="ml-2 border rounded px-2 py-1 text-sm"
                value={order.status}
                onChange={handleStatusChange}
                disabled={updating}
              >
                <option value="pending">En attente</option>
                <option value="confirmed">Confirmée</option>
                <option value="shipped">Expédiée</option>
                <option value="delivered">Livrée</option>
                <option value="cancelled">Annulée</option>
              </select>
            ) : (
              <span className="ml-2">{order.status}</span>
            )}
          </p>
        </div>
      </div>

      {/* Order Summary */}
      <div>
        <h2 className="text-lg font-semibold mb-2">Résumé de la commande</h2>
        <table className="w-full text-sm border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">#</th>
              <th className="p-2 border text-left">Produit</th>
              <th className="p-2 border text-right">Prix Unitaire</th>
              <th className="p-2 border text-center">Qté</th>
              <th className="p-2 border text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.products.map((item, idx) => {
              const basePrice = Number(item.price) || 0;
              const sizePrice = Number(item.selectedSize?.price) || 0;
              const unitPrice = basePrice + sizePrice;
              const totalPrice = unitPrice * item.quantity;

              return (
                <tr key={idx} className="border-t">
                  <td className="p-2 border text-center">{idx + 1}</td>
                  <td className="p-2 border text-left">
                    <div>{item.Title}</div>
                    {item.selectedColor && (
                      <div className="text-xs text-gray-500">
                        Couleur: {item.selectedColor.label}
                      </div>
                    )}
                    {item.selectedSize && (
                      <div className="text-xs text-gray-500">
                        Taille: {item.selectedSize.label}
                      </div>
                    )}
                  </td>
                  <td className="p-2 border text-right">{unitPrice} dt</td>
                  <td className="p-2 border text-center">{item.quantity}</td>
                  <td className="p-2 border text-right">{totalPrice} dt</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="4" className="p-2 text-right font-bold border">
                Total:
              </td>
              <td className="p-2 text-right font-bold border">
                {order.products
                  .reduce((acc, item) => {
                    const base = Number(item.price) || 0;
                    const size = Number(item.selectedSize?.price) || 0;
                    return acc + (base + size) * item.quantity;
                  }, 0)
                  .toLocaleString("fr-TN", { minimumFractionDigits: 3 })}{" "}
                dt
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      {/* Buttons (hidden in print) */}
      <div className="print:hidden mt-4 flex justify-end items-center gap-x-4">
        <button
          onClick={() => navigate("/admin/orders")}
          className="text-blue-500 underline"
        >
          ← Retour aux commandes
        </button>
        <button
          onClick={() => window.print()}
          className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 flex items-center"
        >
          <PrinterIcon className="h-5 w-5 mr-1" />
          Imprimer
        </button>
      </div>

      {/* Footer */}
      <div className="mt-8 text-sm flex justify-between text-center text-gray-500 print:text-black print:mt-12">
        <p className="mb-1">Super Siesta</p>
        <p className="mb-1">
          Tél : +216 12 345 678 <span>Email : contact@supersiesta.tn</span>
        </p>
      </div>
    </div>
  );
}
