import {create} from "zustand"
import { api } from "../../api"

export const useProductStore = create((set)=>({
    products: [],
    setProducts: async ()=>{
        const res = await api.getProducts()
        set({products: res.data})
    }
}))