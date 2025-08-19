//1
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditProductForm() {
  //2
  const { id } = useParams();
  const [form, setForm] = useState({ name: "", image: "", price: 0, description: "" });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  //3
  useEffect(() => {
    let isError = true;
    (async () => {
      try {
        const res = await axios.get(`http://localhost:4001/products/${id}`);
        const input = res.data.data;
        // console.log(res.data);
        if (isError) {
          setForm({
            name: input?.name || "",
            image: input?.image || "",
            price: input?.price || 0,
            description: input?.description || "",
          })
        }

      } catch (error) {
        console.log(`Error: ${error}`);
      } finally {
        if (isError) setLoading(false);
      }
    })();
    return () => { isError = false; };
  }, [id]);

  //4
  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((data) => ({
      ...data, [name]: value,
    }));
  }

  //5
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:4001/products/${id}`, form);
      // setProducts(res);
      navigate(`/ViewProductPage/${id}`);
    } catch (error) {
      console.log(`Error : ${error}`);
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            placeholder="Enter name here"
            onChange={onChange}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            value={form.image}
            placeholder="Enter image url here"
            onChange={onChange}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            value={form.price}
            placeholder="Enter price here"
            onChange={onChange}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            value={form.description}
            placeholder="Enter description here"
            onChange={onChange}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
