import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function EditProductForm(props) {
  const navigate = useNavigate();
  const { produceEdit } = props;

  // ใช้ useEffect เพื่อ sync ข้อมูลเมื่อ props เปลี่ยน
  const [produce, setProduce] = useState({
    id: produceEdit?.id || 0,
    name: produceEdit?.name || "",
    price: produceEdit?.price || 0,
    image: produceEdit?.image || "",
    description: produceEdit?.description || "",
  });

  // อัพเดท state เมื่อ produceEdit เปลี่ยน
  useEffect(() => {
    if (produceEdit) {
      setProduce(produceEdit);
    }
  }, [produceEdit]);

  function handleInput(e) {
    const { name, value } = e.target;
    setProduce({
      ...produce,
      [name]: value,
    });
  }

  async function handleOnSumit(e) {
    e.preventDefault()
    try {
      const results = await axios.put(`http://localhost:4001/products/${produce.id}`, produce);
      navigate(`/`)
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <form className="product-form" onSubmit={handleOnSumit}>
      <h1>Edit Product Form</h1>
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
            value={produce?.image || ""}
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
            value={produce?.price || 0}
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
            value={produce?.description || ""}
            placeholder="Enter description here"
            onChange={handleInput}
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
