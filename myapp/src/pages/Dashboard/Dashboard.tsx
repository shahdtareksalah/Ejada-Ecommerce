// src/pages/Dashboard/Dashboard.tsx
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@store/hooks";
import {
  actGetNewArrivals,
  actAddNewArrival,
  actDeleteNewArrival,
} from "@store/newArrivals/act";
import { Container, Row, Col, Alert, Button } from "react-bootstrap";

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();

  // ✅ compatible with slice (items instead of records, loading is boolean)
  const { items: arrivals, loading, error } = useAppSelector(
    (state: any) => state.newArrivals
  );

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [catPrefix, setCatPrefix] = useState("");
  const [img, setImg] = useState("");

  const [alert, setAlert] = useState<{ type: "success" | "danger"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Fetch data when page loads
    dispatch(actGetNewArrivals());
  }, [dispatch]);

  // ✅ Add product
  const handleAddProduct = async () => {
    if (!title || !price || !catPrefix || !img) {
      setAlert({ type: "danger", text: "Please fill all fields" });
      return;
    }

    const payload = {
      title: title.trim(),
      price: Number(price),
      cat_prefix: catPrefix.trim(),
      img: img.trim(),
      max: 10,
    };

    try {
      setSubmitting(true);
      await (dispatch(actAddNewArrival(payload)) as any).unwrap();

      setAlert({ type: "success", text: "Product added successfully" });
      // Reset form
      setTitle("");
      setPrice("");
      setCatPrefix("");
      setImg("");
    } catch (err: any) {
      setAlert({ type: "danger", text: err?.message || "Error while adding product" });
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Delete product
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      await (dispatch(actDeleteNewArrival(id)) as any).unwrap();
      setAlert({ type: "success", text: "Product deleted successfully" });
    } catch (err: any) {
      setAlert({ type: "danger", text: err?.message || "Error while deleting product" });
    }
  };

  return (
    <Container className="my-4">
      <h2 className="mb-4">Dashboard - New Arrivals</h2>

      {alert && (
        <Alert
          variant={alert.type === "success" ? "success" : "danger"}
          onClose={() => setAlert(null)}
          dismissible
        >
          {alert.text}
        </Alert>
      )}

      {error && (
        <Alert variant="danger" dismissible>
          {error}
        </Alert>
      )}

      {/* Form */}
      <Row className="g-3 mb-4">
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Col>
        <Col md={6}>
          <input
            type="number"
            className="form-control"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </Col>
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Category Prefix"
            value={catPrefix}
            onChange={(e) => setCatPrefix(e.target.value)}
          />
        </Col>
        <Col md={6}>
          <input
            type="text"
            className="form-control"
            placeholder="Image URL"
            value={img}
            onChange={(e) => setImg(e.target.value)}
          />
        </Col>
        <Col xs={12}>
          <Button
            variant="dark"
            className="w-100"
            onClick={handleAddProduct}
            disabled={submitting}
          >
            {submitting ? "Adding..." : "Add New Arrival"}
          </Button>
        </Col>
      </Row>

      {/* List */}
      <h3 className="mb-3">New Arrivals</h3>
      {loading ? (
        <p>Loading...</p>
      ) : arrivals.length === 0 ? (
        <p className="text-muted">No new arrivals yet.</p>
      ) : (
        <ul className="list-group">
          {arrivals.map((p: any) => (
            <li
              key={p.id}
              className="list-group-item d-flex align-items-center justify-content-between"
            >
              <div className="d-flex align-items-center">
                <img
                  src={p.img}
                  alt={p.title}
                  style={{
                    width: 60,
                    height: 60,
                    objectFit: "cover",
                    borderRadius: 8,
                    marginRight: 15,
                  }}
                />
                <div>
                  <strong>{p.title}</strong> - ${p.price}
                  <div className="text-muted">Category: {p.cat_prefix}</div>
                </div>
              </div>

              <div>
                <Button variant="danger" size="sm" onClick={() => handleDelete(p.id)}>
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
};

export default Dashboard;
