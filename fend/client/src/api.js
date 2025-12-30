import axios from "axios";

export const api = axios.create({
  baseURL: "https://credential-manager-backend-t5od.onrender.com"
});
