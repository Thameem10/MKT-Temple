import axios from "axios";
const baseURL = import.meta.env.VITE_API_URL;
console.log(baseURL);
const api = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
    "x-mkt-key": "mkt_liveSxQMHeauFsi05N3f73pf822TTrVHTkNT"
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminAuthenticatedToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Axios Error:", error);
    if (error.response) {
      console.log("Error Response:", error.response);
      const { status, data } = error.response;
      if (
        status === 401 ||
        status === 403 ||
        data.message === "Invalid token!"
      ) {
        localStorage.removeItem("adminAuthenticated");
        localStorage.removeItem("adminAuthenticatedToken");
        window.location.href = "/admin/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
