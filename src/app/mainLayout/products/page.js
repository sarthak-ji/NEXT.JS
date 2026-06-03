"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const Page = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data));
  }, []);

  return (
    <div>
      {products.map((elem) => (
        <h4 key={elem.id} onClick={() => console.log("clicked")}>
          {elem.title}
        </h4>
      ))}
    </div>
  );
}

export default Page;