import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useState } from "react";
import { Container, Button, Alert, Card } from "react-bootstrap";
import "../index.css";
import { useDispatch } from "react-redux";
import { login } from "../redux/userSlice";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [serverError, setServerError] = useState("");

  const validationSchema = Yup.object({
    email: Yup.string().email("אימייל לא חוקי").required("שדה חובה"),
    password: Yup.string()
      .required("שדה חובה")
      .min(8, "לפחות 8 תווים")
      .matches(/[A-Z]/, "חייב להכיל אות גדולה")
      .matches(/[a-z]/, "חייב להכיל אות קטנה")
      .matches(/[0-9]/, "חייב להכיל ספרה")
      .matches(/[^a-zA-Z0-9]/, "חייב להכיל תו מיוחד"),
    confirmPassword: Yup.string()
      .required("שדה חובה")
      .oneOf([Yup.ref("password")], "הסיסמאות אינן תואמות"),
  });

  return (
    <div className="auth-background d-flex flex-column align-items-center justify-content-center min-vh-100">
      <div className="mb-4 text-center fade-in-top">
        <h1 className="fw-bold text-success">חנות צעצועים 🧸</h1>
      </div>

      <Card style={{ width: "100%", maxWidth: "420px" }} className="p-4 shadow fade-in-bottom">
        <h3 className="text-center mb-4">הרשמה</h3>

        <Formik
          initialValues={{ email: "", password: "", confirmPassword: "" }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, setFieldError, resetForm }) => {
            setServerError("");
            try {
              // בדיקת כפילות אימייל
              const check = await api.get("/users", {
                params: { email: values.email },
              });

              if (check.data.length > 0) {
                setFieldError("email", "אימייל זה כבר רשום במערכת.");
                setSubmitting(false);
                return;
              }

              // יצירת משתמש חדש
              await api.post("/users", {
                email: values.email,
                password: values.password,
                isAdmin: false,
              });

              // שליפת פרטי המשתמש לצורך התחברות
              const res = await api.get("/users", {
                params: {
                  email: values.email,
                  password: values.password,
                },
              });

              if (res.data.length === 1) {
                const user = res.data[0];
                dispatch(login(user)); // שמירה ב־Redux
                resetForm();
                navigate("/"); // מעבר לעמוד הבית אחרי התחברות
              } else {
                setServerError("לא ניתן לקבל את פרטי המשתמש לאחר ההרשמה.");
              }
            } catch (err) {
              console.error(err);
              setServerError("שגיאה בשמירת המשתמש.");
            }

            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-3">
                <label htmlFor="email">אימייל</label>
                <Field
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                />
                <ErrorMessage name="email" component="div" className="text-danger small" />
              </div>

              <div className="mb-3">
                <label htmlFor="password">סיסמה</label>
                <Field
                  name="password"
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                />
                <ErrorMessage name="password" component="div" className="text-danger small" />
              </div>

              <div className="mb-3">
                <label htmlFor="confirmPassword">אימות סיסמה</label>
                <Field
                  name="confirmPassword"
                  type="password"
                  className="form-control"
                  placeholder="••••••••"
                />
                <ErrorMessage name="confirmPassword" component="div" className="text-danger small" />
              </div>

              {serverError && <Alert variant="danger">{serverError}</Alert>}

              <div className="d-grid">
                <Button type="submit" variant="success" className="mt-2" disabled={isSubmitting}>
                  הרשמה
                </Button>
              </div>

              {/* הוספתי רווח קטן, בלי קישור ללוגין */}
              <div style={{ height: "20px" }}></div>
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  );
};

export default Register;
