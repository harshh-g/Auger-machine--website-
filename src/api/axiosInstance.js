import axios from 'axios'


const axiosInstance = axios.create({
baseURL: 'https://jsonplaceholder.typicode.com',
timeout: 8000,
})


export default axiosInstance