import EditProductForm from "../components/EditProductForm";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function EditProductPage() {
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);

  const navigate = useNavigate();
  const param = useParams();
  const [product, setProduct] = useState({});

  const getProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios.get(`http://localhost:4001/products/${param.productId}`);
      setProduct(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm produceEdit={product} />
      <button onClick={() => navigate(`/`)}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;
