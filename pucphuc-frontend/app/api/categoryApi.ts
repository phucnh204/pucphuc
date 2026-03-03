import axios from "../libs/axiosConfig";

export const categoryApi = {
  getAll: async () => {
    const res = await axios.get("/categories");
    return res.data;
  },
};