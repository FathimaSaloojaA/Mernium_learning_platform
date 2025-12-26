import axios from "axios";

export const submitApplication = (data) =>
  axios.post("http://localhost:5000/api/applications", data);
