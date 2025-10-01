import axios from "axios"

const awakelistAPI = axios.create({
  baseURL: "http://localhost:8000"
})

export default awakelistAPI;