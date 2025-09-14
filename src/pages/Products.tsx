import { useEffect, useState } from "react";
import api from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { RootState } from "../redux/store";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Spinner,
  Toast,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import EditProductModal from "../Components/EditProductModal";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
}
interface Review {
  productId: string;
  rating: number;
  userId: string;
}

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000); // עדכון ברירת מחדל גבוהה
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state: RootState) => state.cart.items);
  const user = useSelector((state: RootState) => state.user.currentUser);

  const fetchProducts = async () => {
    if (!hasMore) return;
    setLoading(true);

    // בנייה דינמית של פרמטרים, שוללת ערכים ריקים או ברירת מחדל לא הגיונית
    const params: any = {
      _limit: 20,
      _page: page,
    };
    if (search.trim() !== "") params.q = search.trim();
    if (minPrice > 0) params.price_gte = minPrice;
    if (maxPrice && maxPrice < 1000000) params.price_lte = maxPrice;

    try {
      const res = await api.get("/products", { params });
      const data: Product[] = res.data;
      console.log("🔎 מוצרים שחזרו מהשרת:", data);

      if (data.length === 0) {
        setHasMore(false);
        return;
      }

      setProducts((prev) => {
        if (page === 1) return data;
        // מניעת כפילויות:
        const existingIds = new Set(prev.map((p) => p.id));
        const newItems = data.filter((p) => !existingIds.has(p.id));
        return [...prev, ...newItems];
      });
    } catch (err) {
      console.error("שגיאה בטעינת המוצרים:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await api.get("/reviews");
      setReviews(res.data);
    } catch (err) {
      console.error("כשל בטעינת הביקורות", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    // איפוס עמודים ומוצרים בכל שינוי של פילטרים
    setProducts([]);
    setPage(1);
    setHasMore(true);
  }, [search, minPrice, maxPrice]);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, minPrice, maxPrice]);

  useEffect(() => {
    const handleScroll = () => {
      if (!hasMore || loading) return;
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 150
      ) {
        setPage((prev) => prev + 1);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  const handleReset = () => {
    setSearch("");
    setMinPrice(0);
    setMaxPrice(10000); // התאמה לאפס ברירת מחדל
  };

  const handleAddToCart = (product: Product) => {
    if (cart.find((p) => p.id === product.id)) return;
    dispatch(addToCart(product));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  const handleEditProduct = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    setProductToEdit(product);
    setShowEditModal(true);
  };

  const handleDeleteProduct = async (e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    if (!window.confirm("האם אתה בטוח שברצונך למחוק את המוצר?")) return;
    try {
      await api.delete(`/products/${productId}`);
      setPage(1);
    } catch (error) {
      console.error("כשל במחיקת מוצר:", error);
    }
  };

  const getAverageRating = (productId: string) => {
    const productReviews = reviews.filter((r) => r.productId === productId);
    if (productReviews.length === 0) return null;
    const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  };

  return (
    <Container className="py-4 bg-dark text-white rounded-4 shadow-lg">
      <h2 className="mb-4 text-center display-5">🌟 קטלוג מוצרים</h2>

      {user?.isAdmin && (
        <div className="text-center mb-4">
          <Button variant="info" onClick={() => navigate("/add-product")}>
             הוסף מוצר
          </Button>
        </div>
      )}

      <Form className="mb-4 p-3 bg-secondary rounded-4">
        <Row className="g-3 align-items-end">
          <Col md={6}>
            <Form.Label>חיפוש מוצר</Form.Label>
            <Form.Control
              placeholder="שם, קטגוריה..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>
          <Col md={3}>
            <Form.Label>מחיר מינימלי</Form.Label>
            <Form.Control
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(Number(e.target.value))}
            />
          </Col>
          <Col md={3}>
            <Form.Label>מחיר מקסימלי</Form.Label>
            <Form.Control
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </Col>
        </Row>
        <div className="text-center mt-3">
          <Button variant="light" onClick={handleReset}>
            🔄 איפוס סינון
          </Button>
        </div>
      </Form>

      <Row>
        {products.map((p) => {
          const rating = getAverageRating(p.id);
          return (
            <Col key={p.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <Card
                className="h-100 shadow-lg border-0 rounded-4 overflow-hidden"
                onClick={() => navigate(`/products/${p.id}`)}
                style={{ cursor: "pointer" }}
              >
                <div
                  style={{
                    height: "180px",
                    backgroundImage: `url(${p.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></div>
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <Card.Title className="text-truncate">{p.name}</Card.Title>
                    <Card.Text>קטגוריה: {p.category}</Card.Text>
                    <Card.Text>₪{p.price}</Card.Text>
                    <Card.Text>{rating ? ` ${rating}  ` : ""}</Card.Text>
                  </div>
                  <div className="mt-2 d-flex flex-wrap gap-2">
                    <Button
                      variant="success"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(p);
                      }}
                    >
                      הוסף לסל
                    </Button>
                    {user?.isAdmin && (
                      <>
                        <Button
                          variant="outline-light"
                          onClick={(e) => handleEditProduct(e, p)}
                        >
                          ערוך
                        </Button>
                        <Button
                          variant="outline-danger"
                          onClick={(e) => handleDeleteProduct(e, p.id)}
                        >
                          מחק
                        </Button>
                      </>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {loading && (
        <div className="text-center mt-4">
          <Spinner animation="border" variant="light" />
          <div>טוען עוד מוצרים...</div>
        </div>
      )}

      <Toast
        show={showToast}
        onClose={() => setShowToast(false)}
        delay={3000}
        autohide
        bg="success"
        style={{ position: "fixed", bottom: 20, right: 20 }}
      >
        <Toast.Body>המוצר נוסף לסל!</Toast.Body>
      </Toast>

      <EditProductModal
        show={showEditModal}
        handleClose={() => setShowEditModal(false)}
        product={productToEdit}
        onSave={() => setPage(1)}
      />
    </Container>
  );
};

export default Products;
