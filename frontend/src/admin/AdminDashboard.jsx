import { useEffect, useState } from "react";
import { API_URL } from "../config";
import { toast } from "react-toastify";

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    seller: "",
    stock: "",
    ratings: "",
    images: [{ image: "" }],
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/products`);
        const data = await response.json();

        if (response.ok && data.success) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <h3>Loading products...</h3>;
  }

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/admin/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setProducts((prevProducts) =>
          prevProducts.filter((product) => product._id !== id),
        );

        toast.success("Product deleted successfully");
      } else {
        toast.error(data.message || "Unable to delete product");
      }
    } catch (error) {
      console.error("Delete Error:", error);
    }
  };

  const updateProduct = async () => {
    try {
      const response = await fetch(
        `${API_URL}/admin/products/${editingProduct._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            name: editingProduct.name,
            price: editingProduct.price,
            stock: editingProduct.stock,
          }),
        },
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product._id === editingProduct._id ? data.product : product,
          ),
        );

        setEditingProduct(null);
        toast.success("Product updated successfully");
      } else {
        alert(data.message || "Unable to update product");
      }
    } catch (error) {
      console.error("Update Error:", error);
    }
  };

  const addProduct = async () => {
    try {
      const response = await fetch(`${API_URL}/admin/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(newProduct),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setProducts((prevProducts) => [...prevProducts, data.product]);

        setShowAddForm(false);

        setNewProduct({
          name: "",
          price: "",
          description: "",
          category: "",
          seller: "",
          stock: "",
          ratings: "",
          images: [{ image: "" }],
        });

        toast.success("Product added successfully");
      } else {
        alert(data.message || "Unable to add product");
      }
    } catch (error) {
      console.error("Add Product Error:", error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      <p>Welcome to Ecart Admin Panel</p>

      <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
        <h4>Product Management</h4>
        <button
          className="btn btn-primary"
          onClick={() => setShowAddForm(true)}
        >
          Add Product
        </button>
        <span className="badge bg-primary">
          Total Products: {products.length}
        </span>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Product Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock</th>
              <th colSpan="2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>
                  <img
                    src={product.images?.[0]?.image}
                    alt={product.name}
                    width="60"
                    height="60"
                    style={{ objectFit: "contain" }}
                  />
                </td>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{product.category}</td>
                <td>{product.stock}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteProduct(product._id)}
                  >
                    Delete
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => setEditingProduct(product)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingProduct && (
        <div className="card mt-4 p-3">
          <h4>Edit Product</h4>

          <input
            type="text"
            className="form-control mb-2"
            value={editingProduct.name}
            onChange={(e) =>
              setEditingProduct({
                ...editingProduct,
                name: e.target.value,
              })
            }
            placeholder="Product Name"
          />

          <input
            type="text"
            className="form-control mb-2"
            value={editingProduct.price}
            onChange={(e) =>
              setEditingProduct({
                ...editingProduct,
                price: e.target.value,
              })
            }
            placeholder="Price"
          />

          <input
            type="text"
            className="form-control mb-2"
            value={editingProduct.stock}
            onChange={(e) =>
              setEditingProduct({
                ...editingProduct,
                stock: e.target.value,
              })
            }
            placeholder="Stock"
          />

          <button className="btn btn-success" onClick={updateProduct}>
            Update Product
          </button>

          <button
            className="btn btn-secondary mt-2"
            onClick={() => setEditingProduct(null)}
          >
            Cancel
          </button>
        </div>
      )}

      {showAddForm && (
        <div className="card p-4 mt-4">
          <h4>Add New Product</h4>

          {[
            "name",
            "price",
            "description",
            "category",
            "seller",
            "stock",
            "ratings",
          ].map((field) => (
            <input
              key={field}
              type="text"
              className="form-control mb-2"
              placeholder={field}
              value={newProduct[field]}
              onChange={(e) =>
                setNewProduct({
                  ...newProduct,
                  [field]: e.target.value,
                })
              }
            />
          ))}

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Product Image URL"
            value={newProduct.images[0].image}
            onChange={(e) =>
              setNewProduct({
                ...newProduct,
                images: [{ image: e.target.value }],
              })
            }
          />

          <button className="btn btn-success" onClick={addProduct}>
            Save Product
          </button>

          <button
            className="btn btn-secondary mt-2"
            onClick={() => setShowAddForm(false)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
