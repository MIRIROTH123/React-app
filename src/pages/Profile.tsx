import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

const Profile = () => {
  const user = useSelector((state: RootState) => state.user.currentUser);

  if (!user)
    return (
      <div
        className="d-flex justify-content-center align-items-center min-vh-100"
        style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "26px", color: "#000" }}
      >
        אנא התחבר כדי לצפות בפרופיל שלך.
      </div>
    );

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ fontFamily: "Cormorant Garamond, serif", color: "#000", textAlign: "center" }}
    >
      <div>
        <h1 style={{ fontSize: "3rem", marginBottom: "30px" }}> פרטים אודותי</h1>

        <div style={{ fontSize: "24px", marginBottom: "20px" }}>
          <strong>אימייל:</strong> <br /> {user.email}
        </div>

        <div style={{ fontSize: "24px" }}>
          <strong>תפקיד:</strong> <br />
          {user.isAdmin ? " מנהל מערכת" : " משתמש רגיל"}
        </div>
      </div>
    </div>
  );
};

export default Profile;
