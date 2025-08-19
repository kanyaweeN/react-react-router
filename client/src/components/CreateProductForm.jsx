import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateProductForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", image: "", price: 0, description: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((data) => ({
      ...data, [name]: value,
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4001/products/", form);
      const newProduct = res.data.data;
      const id = newProduct?.id;
      if (id) {
        navigate(`/ViewProductPage/${id}`);
      } else {
        navigate("/");
      }
    } catch (error) {
      console.log(`Error : ${error}`);
      alert("สร้างไม่สำเร็จ");
    }
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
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
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
