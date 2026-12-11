import { Fragment, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { API_URL } from "../config";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(`${API_URL}/products?${searchParams}`);
      const data = await res.json();
      setProducts(data.products);
    };

    fetchProducts();
  }, [searchParams]);

  return (
    <Fragment>
      <h1 id="products_heading">Latest Products</h1>

      <section id="products" className="container mt-5">
        <div className="row">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </Fragment>
  );
};

export default Home;
