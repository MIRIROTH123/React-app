import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",  // הפורט שבו json-server שלך באמת רץ
});

export default api;
