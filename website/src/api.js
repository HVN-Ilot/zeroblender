
import axios from 'axios'

const API = axios.create({
  baseURL: 'https://zeroblender-apii.onrender.com',
})

export const getCourses = async () => {
  const response = await API.get('/api/courses')
  return response.data
}

export default API
