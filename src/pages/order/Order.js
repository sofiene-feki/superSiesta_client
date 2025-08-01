import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Breadcrumbs from "../../components/pageProps/Breadcrumbs";
import { useSelector } from "react-redux";
import {
  CreditCardIcon,
  EyeIcon,
  TrashIcon,
  WrenchIcon,
} from "@heroicons/react/24/outline";
import { createOrder, getOrders } from "../../functions/order";
import {
  DataGrid,
  Toolbar,
  ToolbarButton,
  ColumnsPanelTrigger,
  FilterPanelTrigger,
  useGridApiContext,
  QuickFilter,
  QuickFilterControl,
  QuickFilterClear,
  QuickFilterTrigger,
  ExportPrint,
} from "@mui/x-data-grid";
import LinearProgress from "@mui/material/LinearProgress";
import Tooltip from "@mui/material/Tooltip";
import Badge from "@mui/material/Badge";
import Popper from "@mui/material/Popper";
import Paper from "@mui/material/Paper";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import ViewColumnIcon from "@mui/icons-material/ViewColumn";
import FilterListIcon from "@mui/icons-material/FilterList";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { GridActionsCellItem } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import CancelIcon from "@mui/icons-material/Cancel";
import clsx from "clsx";
import styled from "@emotion/styled";
import Divider from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import { ExportCsv } from "@mui/x-data-grid";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import SideNavModal from "../../components/pageProps/shopPage/shopBy/SideNavModal";
import { Select } from "@headlessui/react";
import Input from "@mui/material/Input";
import axios from "axios";
import {
  getProductTitlesByCategories,
  getProductTitlesWithDetails,
} from "../../functions/product";

const StyledQuickFilter = styled(QuickFilter)({
  display: "grid",
  alignItems: "center",
});

const StyledToolbarButton = styled(ToolbarButton)(({ theme, ownerState }) => ({
  gridArea: "1 / 1",
  width: "min-content",
  height: "min-content",
  zIndex: 1,
  opacity: ownerState.expanded ? 0 : 1,
  pointerEvents: ownerState.expanded ? "none" : "auto",
  //  transition: theme.transitions.create(["opacity"]),
}));

const StyledTextField = styled(TextField)(({ theme, ownerState }) => ({
  gridArea: "1 / 1",
  overflowX: "clip",
  width: ownerState.expanded ? 260 : "var(--trigger-width)",
  opacity: ownerState.expanded ? 1 : 0,
  // transition: theme.transitions.create(["width", "opacity"]),
}));

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  let [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  function CustomToolbar() {
    const [exportMenuOpen, setExportMenuOpen] = React.useState(false);
    const exportMenuTriggerRef = React.useRef(null);

    return (
      <Toolbar>
        <Typography
          onClick={() => setIsOpen(true)}
          fontWeight="medium"
          sx={{ flex: 1, mx: 0.5 }}
        >
          Toolbar
        </Typography>

        <Tooltip title="Columns">
          <ColumnsPanelTrigger render={<ToolbarButton />}>
            <ViewColumnIcon fontSize="small" />
          </ColumnsPanelTrigger>
        </Tooltip>

        <Tooltip title="Filters">
          <FilterPanelTrigger
            render={(props, state) => (
              <ToolbarButton {...props} color="default">
                <Badge
                  badgeContent={state.filterCount}
                  color="primary"
                  variant="dot"
                >
                  <FilterListIcon fontSize="small" />
                </Badge>
              </ToolbarButton>
            )}
          />
        </Tooltip>

        <Divider
          orientation="vertical"
          variant="middle"
          flexItem
          sx={{ mx: 0.5 }}
        />
        <Tooltip title="Export">
          <ToolbarButton
            ref={exportMenuTriggerRef}
            id="export-menu-trigger"
            aria-controls="export-menu"
            aria-haspopup="true"
            aria-expanded={exportMenuOpen ? "true" : undefined}
            onClick={() => setExportMenuOpen(true)}
          >
            <FileDownloadIcon fontSize="small" />
          </ToolbarButton>
        </Tooltip>

        <Menu
          id="export-menu"
          anchorEl={exportMenuTriggerRef.current}
          open={exportMenuOpen}
          onClose={() => setExportMenuOpen(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            list: {
              "aria-labelledby": "export-menu-trigger",
            },
          }}
        >
          <ExportPrint
            render={<MenuItem />}
            onClick={() => setExportMenuOpen(false)}
          >
            Print
          </ExportPrint>
          <ExportCsv
            render={<MenuItem />}
            onClick={() => setExportMenuOpen(false)}
          >
            Download as CSV
          </ExportCsv>
          {/* Available to MUI X Premium users */}
          {/* <ExportExcel render={<MenuItem />}>
           Download as Excel
          </ExportExcel> */}
        </Menu>

        <StyledQuickFilter>
          <QuickFilterTrigger
            render={(triggerProps, state) => (
              <Tooltip title="Search" enterDelay={0}>
                <StyledToolbarButton
                  {...triggerProps}
                  ownerState={{ expanded: state.expanded }}
                  color="default"
                  aria-disabled={state.expanded}
                >
                  <SearchIcon fontSize="small" />
                </StyledToolbarButton>
              </Tooltip>
            )}
          />
          <QuickFilterControl
            render={({ ref, ...controlProps }, state) => (
              <StyledTextField
                {...controlProps}
                ownerState={{ expanded: state.expanded }}
                inputRef={ref}
                aria-label="Search"
                placeholder="Search..."
                size="small"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon fontSize="small" />
                      </InputAdornment>
                    ),
                    endAdornment: state.value ? (
                      <InputAdornment position="end">
                        <QuickFilterClear
                          edge="end"
                          size="small"
                          aria-label="Clear search"
                          material={{ sx: { marginRight: -0.75 } }}
                        >
                          <CancelIcon fontSize="small" />
                        </QuickFilterClear>
                      </InputAdornment>
                    ) : null,
                    ...controlProps.slotProps?.input,
                  },
                  ...controlProps.slotProps,
                }}
              />
            )}
          />
        </StyledQuickFilter>
      </Toolbar>
    );
  }

  const fetchOrders = async () => {
    try {
      const res = await getOrders();
      const formatted = res.data.map((order, index) => ({
        id: order._id,
        index: index + 1,
        clientName: order.clientName,
        email: order.email,
        phone: order.phone,
        adresse: order.adresse,
        status: order.status,
        productCount: order.products.length,
        createdAt: new Date(order.createdAt).toLocaleString(),
      }));
      setOrders(formatted);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const columns = [
    { field: "index", headerName: "#", width: 70 },
    { field: "clientName", headerName: "Client", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "adresse", headerName: "Adresse", flex: 1 },
    { field: "phone", headerName: "Phone", width: 130 },
    { field: "productCount", headerName: "Items", width: 90 },
    { field: "status", headerName: "Status", width: 120 },
    { field: "createdAt", headerName: "Date", width: 180 },
    {
      field: "actions",
      headerName: "Actions",
      type: "actions",
      flex: 0.3,
      getActions: (params) => [
        <Tooltip title="voir" arrow key="view">
          <GridActionsCellItem
            icon={<EyeIcon className="w-6 h-6" />}
            label="open"
            component={Link}
            to={`/order/${params.row.id}`}
          />
        </Tooltip>,
        <GridActionsCellItem
          key="edit"
          icon={<WrenchIcon className="w-6 h-6" />}
          label="Edit"
          component={Link}
          to={`/order/${params.row.id}`}
          showInMenu
        />,
        <GridActionsCellItem
          key="delete"
          icon={<TrashIcon className="w-6 h-6" />}
          label="Delete"
          onClick={() => console.log(params)}
          showInMenu
        />,
      ],
    },
  ];

  const [order, setOrder] = useState({
    clientName: "",
    adresse: "",
    email: "",
    phone: "",
    products: [],
  });

  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    getProductTitlesWithDetails().then((res) => {
      setAllProducts(
        res.data.map((product) => ({
          label: product.Title,
          value: product._id,
          ...product,
        }))
      );
      console.log("All products fetched:", res.data);
    });
  }, []);

  const handleProductChange = (index, field, value) => {
    const updated = [...order.products];
    updated[index][field] = value;
    setOrder({ ...order, products: updated });
  };

  const addProduct = () => {
    setOrder({
      ...order,
      products: [
        ...order.products,
        {
          product: "",
          Title: "",
          quantity: 1,
          price: 0,
          selectedColor: null,
          selectedSize: null,
        },
      ],
    });
  };

  const removeProduct = (index) => {
    const updated = [...order.products];
    updated.splice(index, 1);
    setOrder({ ...order, products: updated });
  };

  const handleSubmit = async () => {
    // try {
    //   await axios.post("/api/orders", order);
    //   if (onSuccess) onSuccess();
    // } catch (err) {
    //   console.error("Order creation failed", err);
    // }
  };
  const updateProduct = (index, field, value) => {
    const updatedProducts = [...order.products];
    updatedProducts[index][field] = value;
    setOrder({ ...order, products: updatedProducts });
  };
  const calculateTotal = () => {
    return order.products.reduce((acc, item) => {
      const itemPrice = Number(item.price || 0);
      const quantity = Number(item.quantity || 1);
      return acc + itemPrice * quantity;
    }, 0);
  };
  return (
    <div>
      <div className="max-w-container mx-auto px-4">
        <Breadcrumbs title="Finaliser votre commande" />
        <div className="w-full h-[500px] bg-white shadow-md rounded-xl">
          <DataGrid
            rows={orders}
            columns={columns}
            loading={loading}
            pageSize={10}
            slots={{ toolbar: CustomToolbar }}
            showToolbar
          />
        </div>
      </div>
      <SideNavModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        title="Créer une commande"
        message={
          <div className="space-y-6 z-50">
            {/* Client Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {["clientName", "adresse", "email", "phone"].map((field) => (
                <div key={field}>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    {field === "clientName"
                      ? "Nom du client"
                      : field === "adresse"
                      ? "Adresse"
                      : field === "email"
                      ? "Email"
                      : "Téléphone"}
                  </label>
                  <input
                    className="w-full py-2 px-3 border border-gray-300 rounded-md text-base placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-primeColor"
                    type={field === "email" ? "email" : "text"}
                    placeholder={
                      field === "clientName"
                        ? "Entrez votre nom ici"
                        : field === "adresse"
                        ? "Ex: 12 Rue Habib Bourguiba"
                        : field === "email"
                        ? "example@email.com"
                        : "Ex: +216 00 000 000"
                    }
                    name={field}
                    value={order[field]}
                    onChange={(e) =>
                      setOrder({ ...order, [field]: e.target.value })
                    }
                  />
                </div>
              ))}
            </div>

            {/* Products Section */}
            <div className="space-y-6">
              {order.products.map((item, index) => {
                const selectedProduct = allProducts.find(
                  (p) => p._id === item.product
                );
                return (
                  <div
                    key={index}
                    className="bg-gray-50 p-4 rounded-md border border-gray-300 shadow-sm space-y-3 relative"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Product Dropdown */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Produit
                        </label>
                        <select
                          className="w-full py-2 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primeColor"
                          value={item.product}
                          onChange={(e) => {
                            const selected = allProducts.find(
                              (p) => p._id === e.target.value
                            );
                            updateProduct(index, "product", selected._id);
                            updateProduct(index, "Title", selected.Title);
                            updateProduct(index, "price", selected.Price);
                            updateProduct(index, "selectedColor", null);
                            updateProduct(index, "selectedSize", null);
                          }}
                        >
                          <option value="">Sélectionner un produit</option>
                          {allProducts.map((p) => (
                            <option key={p._id} value={p._id}>
                              {p.Title}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Size Dropdown */}
                      {selectedProduct?.sizes?.length > 0 && (
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-1 block">
                            Taille
                          </label>
                          <select
                            className="w-full py-2 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primeColor"
                            value={item.selectedSize?._id || ""}
                            onChange={(e) => {
                              const selectedSize = selectedProduct.sizes.find(
                                (s) => s._id === e.target.value
                              );
                              updateProduct(
                                index,
                                "selectedSize",
                                selectedSize || null
                              );
                              updateProduct(
                                index,
                                "price",
                                Number(selectedSize?.price) || 0
                              );
                            }}
                          >
                            <option value="">Sélectionner une taille</option>
                            {selectedProduct.sizes.map((size) => (
                              <option key={size._id} value={size._id}>
                                {size.label} - {size.price} DT
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Color Dropdown */}
                      {selectedProduct?.colors?.length > 0 && (
                        <div>
                          <label className="text-sm font-medium text-gray-700 mb-1 block">
                            Couleur
                          </label>
                          <select
                            className="w-full py-2 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primeColor"
                            value={item.selectedColor?._id || ""}
                            onChange={(e) => {
                              const selectedColor = selectedProduct.colors.find(
                                (c) => c._id === e.target.value
                              );
                              updateProduct(
                                index,
                                "selectedColor",
                                selectedColor || null
                              );
                            }}
                          >
                            <option value="">Sélectionner une couleur</option>
                            {selectedProduct.colors.map((color) => (
                              <option key={color._id} value={color._id}>
                                {color.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Quantity */}
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Quantité
                        </label>
                        <input
                          type="number"
                          min="1"
                          className="w-full py-2 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primeColor"
                          placeholder="Quantité"
                          value={item.quantity}
                          onChange={(e) =>
                            updateProduct(
                              index,
                              "quantity",
                              Number(e.target.value)
                            )
                          }
                        />
                      </div>
                    </div>

                    {/* Remove button */}
                    <div className="text-right">
                      <button
                        onClick={() => removeProduct(index)}
                        className="text-red-600 text-sm hover:underline"
                      >
                        Supprimer ce produit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add Button */}
            <button
              onClick={addProduct}
              className="flex items-center gap-2 px-4 py-2 bg-primeColor text-white rounded-md hover:bg-opacity-90 transition"
            >
              + Ajouter un produit
            </button>
            <div className="text-right font-semibold text-lg text-gray-800 pt-2">
              Total:{" "}
              <span className="text-primeColor">
                {calculateTotal().toFixed(2)} DT
              </span>
            </div>
            {/* Submit */}
            <div className="text-right pt-4">
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition"
              >
                Créer la commande
              </button>
            </div>
          </div>
        }
      />
    </div>
  );
};

export default Order;
