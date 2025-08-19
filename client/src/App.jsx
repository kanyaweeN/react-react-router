import "./App.css";
import HomePage from "./pages/HomePage";
import EditProductPage from "./pages/EditProductPage";
import CreateProductPage from "./pages/CreateProductPage";
import ViewProductPage from "./pages/ViewProductPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/EditProductPage/:id" element={<EditProductPage />} />
          <Route path="/CreateProductPage" element={<CreateProductPage />} />
          <Route path="/ViewProductPage/:id" element={<ViewProductPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App;
