const BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function get<T>(endpoint:string): Promise<T> {
  
   const response = await fetch(`${BASE_URL}/${endpoint}`);
   if(response.ok) {
    const jsonResponse = await response.json();

    return jsonResponse;
   }
   throw new Error('Failed to retrieve data');    
}

export const apiClient = {
    get,
}