import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { API_URL } from "../config";

const ProductDetails = ({ cartItems, setCartItems }) => {
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`${API_URL}/products/${id}`);
      const data = await res.json();
      setProduct(data.singleProduct);
    };

    fetchProduct();
  }, [id]);

  const addToCart = () => {
    const itemExists = cartItems.find(
      (item) => item.product._id === product._id,
    );

    if (!itemExists) {
      setCartItems([...cartItems, { product, qty }]);
    }
    toast.success("Cart Item added sucessfully");
  };

  const increaseQty = () => {
    if (product.stock == qty) {
      return;
    }
    setQty((currentQty) => currentQty + 1);
  };

  const decreaseQty = () => {
    setQty((currentQty) => (currentQty > 1 ? currentQty - 1 : 1));
  };

  return (
    product && (
      <div className="container container-fluid">
        <div className="row f-flex justify-content-around">
          <div className="col-12 col-lg-5 img-fluid" id="product_image">
            <img
              src={product.images[0].image}
              alt="sdf"
              height="500"
              width="500"
            />
          </div>

          <div className="col-12 col-lg-5 mt-5">
            <h3>{product.name}</h3>

            <hr />

            <div className="rating-outer">
              <div
                className="rating-inner"
                style={{ width: `${(product.ratings / 5) * 100}%` }}
              ></div>
            </div>

            <hr />

            <p id="product_price">${product.price}</p>
            <div className="stockCounter d-inline">
              <span className="btn btn-danger minus" onClick={decreaseQty}>
                -
              </span>

              <input
                type="number"
                className="form-control count d-inline"
                value={qty}
                readOnly
              />

              <span className="btn btn-primary plus" onClick={increaseQty}>
                +
              </span>
            </div>
            <button
              type="button"
              id="cart_btn"
              disabled={product.stock == 0}
              className="btn btn-primary d-inline ml-4"
              onClick={addToCart}
            >
              Add to Cart
            </button>

            <hr />

            <p>
              Status:{" "}
              <span
                id="stock_status"
                className={product.stock > 0 ? "text-success" : "text-danger"}
              >
                {" "}
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </p>

            <hr />

            <h4 className="mt-2">Description:</h4>
            <p>{product.description}</p>
            <hr />
            <p id="product_seller mb-3">
              Sold by: <strong>{product.seller}</strong>
            </p>

            <div className="rating w-50"></div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductDetails;
