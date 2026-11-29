import axios from "axios";
import { useUserStore } from "./src/store/useUserStore";
const BASE_URL = import.meta.env.VITE_API_URL + "api" || "https://api.kitek-pg.ru/api/marketplace/"

const apiInstance = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
})
apiInstance.interceptors.request.use((config) => {
    const { session } = useUserStore.getState()
    if (session?.token) config.headers.Authorization = `Bearer ${session.token}`
    return config
})
const registerUser = async (user) => {
    const res = await apiInstance.post("/auth/register", user)
    return res
}
const loginUser = async (user) => {
    const res = await apiInstance.post("/auth/login", user)
    return res
}
const getProducts = async () => {
    const res = await apiInstance.get("/items")
    return res
}
const getSats = async () => {
    const res = await apiInstance.get("/stats")
    return res
}
const getProduct = async (id) => {
    const res = await apiInstance.get(`/items/${id}`)
    return res
}
const getProductBid = async (id) => {
    const res = await apiInstance.get(`/items/${id}/bids`)
    return res
}
const postBid = async (id,myBid) => {
    const res = await apiInstance.post(`/items/${id}/bids`,myBid)
    return res
}
const postProduct = async (item)=>{
    const res = await apiInstance.post(`/items`,item)
    return res
}
const getMyBids = async ()=>{
    const res = await apiInstance.get('/bids/my')
    return res
}
const deleteMyProduct = async (id)=>{
    const res = await apiInstance.delete(`/items/${id}`)
    return res
}

export const api = {
    registerUser,
    loginUser,
    getProducts,
    getProduct,
    getProductBid,
    getSats,
    postBid,
    postProduct,
    getMyBids,
    deleteMyProduct

}