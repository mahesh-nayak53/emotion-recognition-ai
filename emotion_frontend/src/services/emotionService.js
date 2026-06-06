import axios from "axios";

const API_URL = "http://localhost:8081/api/emotions";

export const predictEmotion = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await axios.post(`${API_URL}/predict`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const getStats = async () => {
  const response = await axios.get(`${API_URL}/stats`);

  return response.data;
};

export const getHistory = async () => {
  const response = await axios.get(API_URL);

  return response.data;
};