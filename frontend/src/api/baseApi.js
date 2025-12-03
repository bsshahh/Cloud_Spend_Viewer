import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;
const BASE_URL = `${API_BASE_URL}/api/spend`;

// export const fetchSpendData = async (filters = {}, page = 1, limit = 10, sort = null, order = "desc") => {
//   // Create URLSearchParams
//   const params = new URLSearchParams();
  
//   // Add filter params
//   if (filters.cloud) params.append('cloud', filters.cloud);
//   if (filters.month) params.append('month', filters.month);
//   if (filters.team) params.append('team', filters.team);
//   if (filters.env) params.append('env', filters.env);
  
//   // Add pagination params
//   params.append('page', page);
//   params.append('limit', limit);
  
//   // Add sorting params
//   if (sort) {
//     params.append('sort', sort);
//     params.append('order', order);
//   }
  
//   const url = `${BASE_URL}?${params.toString()}`;
  
//   const response = await axios.get(url);
//   return response.data;
// };
// baseApi.js
export const fetchSpendData = async (
  filters = {}, 
  page = 1, 
  limit = 10, 
  sort = null, 
  order = "desc",
  getAll = false 
) => {
  const params = new URLSearchParams();
  
  // Add filter params
  if (filters.cloud) params.append('cloud', filters.cloud);
  if (filters.month) params.append('month', filters.month);
  if (filters.team) params.append('team', filters.team);
  if (filters.env) params.append('env', filters.env);
  
  // Add pagination params (only if not getting all data)
  if (!getAll) {
    params.append('page', page);
    params.append('limit', limit);
  }
  
  // Add sorting params
  if (sort) {
    params.append('sort', sort);
    params.append('order', order);
  }
  
  // Add getAll flag
  if (getAll) {
    params.append('getAll', 'true');
  }
  
  const url = `${BASE_URL}?${params.toString()}`;
  const response = await axios.get(url);
  return response.data;
};