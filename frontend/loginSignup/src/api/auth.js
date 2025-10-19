import axios from "axios";

const API_BASE_URL = "http://localhost:4000/api/auth";


// signup
export const signUpUser = async(formData)=>{
    try {
        const res = await axios.post(`${API_BASE_URL}/signup`,formData);
        return res.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
}

// login

export const login = async(formData)=>{
    try {
        const res = await axios.post(`${API_BASE_URL}/login`,formData);
        return res.data;
        throw error.response?.data || error.message;
    } catch (error) {
        
    }
}