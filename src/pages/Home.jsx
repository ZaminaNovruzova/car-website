import { data } from "../db/data";
import ProductCard from "../components/ProductCard";
const Home = () => {
  return (
    <section className="home">
      <div className="container">
        <div className="row">
          <h2>Maşınlar</h2>
          <div className="carBox">
            {data.map((item, index) => (
              <ProductCard key={index} data={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
