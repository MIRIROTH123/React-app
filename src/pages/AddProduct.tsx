import { useState } from "react";
import api from "../services/api";
import { Container, Form, Button, Card, Toast, ToastContainer } from "react-bootstrap";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post("/products", {
        name,
        category: "",
        price: Number(price),
        image,
      });

      setShowToast(true);
      setName("");
      setPrice("");
      setImage("");
    } catch (err) {
      alert("שגיאה בהוספת המוצר. אנא נסה שוב.");
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: "480px" }}>
      <h2
        className="mb-5 text-center"
        style={{
          fontWeight: "700",
          fontSize: "2.4rem",
          color: "#2c3e50",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          letterSpacing: "1.2px",
        }}
      >
        הוספת מוצר חדש
      </h2>

      <Card
        className="shadow-sm"
        style={{
          padding: "30px",
          borderRadius: "12px",
          backgroundColor: "#f7f9fc",
          border: "none",
        }}
      >
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label
              style={{
                fontWeight: "600",
                fontSize: "1rem",
                color: "#34495e",
                marginBottom: "8px",
              }}
            >
              שם המוצר
            </Form.Label>
            <Form.Control
              placeholder="הזן שם מוצר"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{
                borderRadius: "6px",
                border: "1.5px solid #ced4da",
                padding: "10px 15px",
                fontSize: "1rem",
                transition: "border-color 0.3s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#1abc9c")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#ced4da")}
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label
              style={{
                fontWeight: "600",
                fontSize: "1rem",
                color: "#34495e",
                marginBottom: "8px",
              }}
            >
              מחיר (₪)
            </Form.Label>
            <Form.Control
              type="number"
              placeholder="הזן מחיר"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              style={{
                borderRadius: "6px",
                border: "1.5px solid #ced4da",
                padding: "10px 15px",
                fontSize: "1rem",
                transition: "border-color 0.3s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#1abc9c")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#ced4da")}
            />
          </Form.Group>

          <Form.Group className="mb-5">
            <Form.Label
              style={{
                fontWeight: "600",
                fontSize: "1rem",
                color: "#34495e",
                marginBottom: "8px",
              }}
            >
              כתובת URL לתמונה
            </Form.Label>
            <Form.Control
              placeholder="https://example.com/image.jpg"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
              style={{
                borderRadius: "6px",
                border: "1.5px solid #ced4da",
                padding: "10px 15px",
                fontSize: "1rem",
                transition: "border-color 0.3s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#1abc9c")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#ced4da")}
            />
          </Form.Group>

          <div className="d-grid">
            <Button
              type="submit"
              style={{
                backgroundColor: "#1abc9c",
                border: "none",
                padding: "12px 0",
                fontWeight: "700",
                fontSize: "1.1rem",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgb(26 188 156 / 0.4)",
                transition: "background-color 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#16a085";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 16px rgb(22 160 133 / 0.6)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = "#1abc9c";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgb(26 188 156 / 0.4)";
              }}
            >
              הוסף מוצר
            </Button>
          </div>
        </Form>
      </Card>

      <ToastContainer position="top-end" className="p-3">
        <Toast
          onClose={() => setShowToast(false)}
          show={showToast}
          delay={3000}
          autohide
          bg="success"
        >
          <Toast.Header closeButton={false}>
            <strong className="me-auto text-white">הצלחה</strong>
          </Toast.Header>
          <Toast.Body className="text-white">🎉 המוצר נוסף בהצלחה!</Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  );
};

export default AddProduct;
