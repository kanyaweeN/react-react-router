import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateProductForm() {
  const navigate = useNavigate();

  // ใช้ useEffect เพื่อ sync ข้อมูลเมื่อ props เปลี่ยน
  const [produce, setProduce] = useState({
    // id: 0,
    name: "",
    price: 0,
    image: "",
    description: "",
  });

  function handleInput(e) {
    const { name, value } = e.target;
    setProduce({
      ...produce,
      [name]: value,
    });
  }

  async function handleOnSumit(e) {
    e.preventDefault()
    let isSave = true;
    if (!produce.name || !produce.description) {
      isSave = false;
      alert("กรุณาใส่ข้อมูล")
    }

    if (isSave) {
      try {
        await axios.post(`http://localhost:4001/products`, produce);
        navigate(`/`)
      } catch (e) {
        console.log(e);
      }
    }

  }

  return (
    <form className="product-form" onSubmit={handleOnSumit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            value={produce?.name || ""}
            placeholder="Enter name here"
            onChange={handleInput}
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
            placeholder="Enter image url here"
            onChange={handleInput}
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
            placeholder="Enter price here"
            onChange={handleInput}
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
            placeholder="Enter description here"
            onChange={handleInput}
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
