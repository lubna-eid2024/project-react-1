import React, { useState, useEffect } from "react";

export default function Product() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    quantity: "",
    category: "",
    freeShipping: false,
  });

  const [products, setProducts] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [backgroundColor, setBack] = useState("#ffffff");
  const grenerateRanderColor = () => {
    const latters = "0123456789ABCDEF";
    let color = "#";
    for (let index = 0; index < 6; index++) {
      color += latters[Math.floor(Math.random() * 16)];
    }
    return color;
  };
  useEffect(() => {
    const Interval = setInterval(() => {
      setBack(grenerateRanderColor());
    }, 1000);
    return () => clearInterval(Interval);
  }, []);
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();

    if (
      !product.name ||
      !product.price ||
      !product.quantity ||
      !product.category
    ) {
      alert("Please fill all fields!");
      return;
    }

    const newProduct = {
      id: nextId,
      ...product,
    };

    setProducts((prevProducts) => [...prevProducts, newProduct]);
    setNextId(nextId + 1);

    setProduct({
      name: "",
      price: "",
      quantity: "",
      category: "",
      freeShipping: false,
    });
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== productId)
    );
  };

  return (
    <>
      <h1 className="text-center"> Product Management </h1>
      <div
        className="d-flex vh-100 container-fluid p-5"
        style={{
          backgroundColor: backgroundColor,
          transition: "background-color 1s ease",
        }}
      >
        <div className="container d-flex bg-light">
          <form className="w-100" onSubmit={handleAddProduct}>
            <p className="fs-3 fw-semibold"> Add / Edit Product</p>
            <div className="mt-3">
              <label htmlFor="productName" className="form-label fw-normal">
                Product Name
              </label>
              <input
                type="text"
                className="form-control"
                id="productName"
                name="name"
                value={product.name}
                onChange={handleInputChange}
                placeholder="Enter Product Name"
                required
              />
            </div>
            <div className="mt-3">
              <label htmlFor="productPrice" className="form-label fw-normal">
                Price ($)
              </label>
              <input
                type="number"
                className="form-control"
                id="productPrice"
                name="price"
                value={product.price}
                onChange={handleInputChange}
                placeholder="Enter Product Price"
                min="0"
                step="0.01"
                required
              />
            </div>
            <div className="mt-3">
              <label htmlFor="productQuantity" className="form-label fw-normal">
                Quantity
              </label>
              <input
                type="number"
                className="form-control"
                id="productQuantity"
                name="quantity"
                value={product.quantity}
                onChange={handleInputChange}
                placeholder="Quantity"
                min="0"
                required
              />
            </div>
            <div className="mt-3">
              <label htmlFor="productCategory" className="form-label fw-normal">
                Category
              </label>
              <input
                type="text"
                className="form-control"
                id="productCategory"
                name="category"
                value={product.category}
                onChange={handleInputChange}
                placeholder="Category"
                required
              />
            </div>
            <div className="form-check mt-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="freeShipping"
                name="freeShipping"
                checked={product.freeShipping}
                onChange={handleInputChange}
              />
              <label
                className="form-check-label fw-normal"
                htmlFor="freeShipping"
              >
                Free Shipping
              </label>
            </div>

            <div className="mt-3">
              <button
                type="submit"
                className="btn btn-primary btn-lg px-4 py-2 rounded-4 fw-semibold shadow w-100"
              >
                + Add Product
              </button>
            </div>
          </form>
        </div>
      </div>
      <h3 className="ps-3">Product List</h3>
      <div className="container-fluid d-flex py-1">
        <table className="table table-dark table-striped">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Product Name</th>
              <th scope="col">Price ($)</th>
              <th scope="col">Quantity</th>
              <th scope="col">Category</th>
              <th scope="col">Free Shipping</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody className="table-group-divider">
            {products.map((productItem) => (
              <tr key={productItem.id}>
                <td>{productItem.id}</td>
                <td>{productItem.name}</td>
                <td>${productItem.price}</td>
                <td>{productItem.quantity}</td>
                <td>{productItem.category}</td>
                <td>{productItem.freeShipping ? "Yes" : "No"}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDeleteProduct(productItem.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-center">© 2025 My App. All rights reserved.</p>
    </>
  );
}
