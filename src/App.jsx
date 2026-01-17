import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setloading] = useState(true);
  const [show, setshow] = useState(true);
  const [count, setCount] = useState(1);
  const [filter, setfilter] = useState("");
  const limit = 50;
  const filterProducts = products.filter((pr) =>
    pr.title.toLowerCase().includes(filter.toLowerCase()),
  );
  useEffect(() => {
    setloading(true);
    axios
      .get("https://dummyjson.com/products", {
        params: { limit: limit * count },
      })
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.log(err))
      .finally(() => setloading(false));
  }, [count]);

  return (
    <>
      {!show && (
        <button onClick={() => setshow(true)} className="btn">
          Show
        </button>
      )}
      {show && (
        <button onClick={() => setshow(false)} className="btn">
          Hide
        </button>
      )}
      {show && (
        <input className="input"
          value={filter}
          onChange={(e) => setfilter(e.target.value)}
          type="text"
          placeholder="Search"
        />
      )}
      {show && (
        <ul className="cards">
          {loading && <div className="loader"></div>}
          {filterProducts.map((pr) => (
            <li className="card" key={pr.id}>
              <img src={pr.thumbnail} alt="pr.title" />
              <p>{pr.title}</p>
            </li>
          ))}
        </ul>
      )}
      {products.length > 0 && (
        <button onClick={() => setCount((prev) => prev + 1)} className="btn">
          Show More
        </button>
      )}
    </>
  );
}

export default App;
