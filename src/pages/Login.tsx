import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../redux/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const dispatch = useDispatch();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
        padding: 20,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          backgroundColor: "white",
          padding: 30,
          borderRadius: 8,
          boxShadow: "0 0 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>התחבר לחשבונך</h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={Yup.object({
            email: Yup.string().email("אימייל לא חוקי").required("שדה חובה"),
            password: Yup.string().required("שדה חובה"),
          })}
          onSubmit={async (values, { setSubmitting }) => {
            setServerError("");
            try {
              const res = await api.get("/users", {
                params: {
                  email: values.email,
                  password: values.password,
                },
              });

              if (res.data.length === 1) {
                const user = res.data[0];
                dispatch(login(user));
                navigate("/");
              } else {
                alert("המשתמש לא קיים במערכת, מועבר להרשמה");
                navigate("/register", { state: { email: values.email } });
              }
            } catch {
              setServerError("שגיאת שרת. נסה שוב מאוחר יותר.");
            }
            setSubmitting(false);
          }}
        >
          <Form>
            <div style={{ marginBottom: 15 }}>
              <label htmlFor="email">אימייל</label>
              <br />
              <Field
                name="email"
                type="email"
                style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
              />
              <ErrorMessage name="email">
                {(msg) => (
                  <div style={{ color: "red", fontSize: 12 }}>{msg}</div>
                )}
              </ErrorMessage>
            </div>

            <div style={{ marginBottom: 15 }}>
              <label htmlFor="password">סיסמה</label>
              <br />
              <Field
                name="password"
                type="password"
                style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
              />
              <ErrorMessage name="password">
                {(msg) => (
                  <div style={{ color: "red", fontSize: 12 }}>{msg}</div>
                )}
              </ErrorMessage>
            </div>

            {serverError && (
              <div style={{ color: "red", marginBottom: 15 }}>{serverError}</div>
            )}

            <button
              type="submit"
              style={{
                width: "100%",
                padding: 10,
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
                fontSize: 16,
              }}
            >
              התחבר
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Login;

// כדי לוודא שזה מודול TypeScript תקין
export {};
