import { Link } from "react-router-dom";
import ProductCard from "../components/product-card";

const home = () => {
  const addToCartHandler = () => {};
  return (
    <div className="home">
      <section></section>
      <h1>
        Latest Products
        <Link to={"/search"} className="findmore">
          More
        </Link>
      </h1>
      <main>
        <ProductCard
          photo="adfad.jpg"
          price={233}
          name="Guchi"
          stock={4}
          handler={addToCartHandler}
          productId="1234"
        />
      </main>
    </div>
  );
};

export default home;
