import axios from "../libs/axiosConfig";

export const productApi = {
    getAll: () => axios.get("/products").then(res => res.data),

    getByCategory: (slug: string, page = 1, limit = 10) =>
        axios
            .get(`/products/category/${slug}?page=${page}&limit=${limit}`)
            .then(res => res.data),

    getOne: (id: number) => axios.get(`/products/${id}`).then(res => res.data),
};
