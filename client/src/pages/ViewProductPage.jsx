import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`http://localhost:4001/products/${id}`)
        // console.log(res);
        setProducts(res.data.data);
      } catch (e) {
        console.log(e)
      }
    })();
  }, [id]);

  return (

    <div className="product">
      <div className="product-preview">
        <img
          src={products.image}
          alt={products.name}
          width="250"
          height="250"
        />
      </div>
      <div className="product-detail">
        <h1>Product name: {products.name} </h1>
        <h2>Product price: {products.price}</h2>
        <p>Product description: {products.description} </p>
        <div className="product-actions">
          <button onClick={() => { navigate("/") }}>Back to Home</button>
        </div>
      </div>
    </div >
  )
}

export default ViewProductPage;
