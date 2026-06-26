import axios from 'axios';

// Export your backend server URL root
export const API_ROOT = "http://localhost:3001"; 

/**
 * Core features required by the application
 */
export async function getUser(userId: string): Promise<any> {
  try {
    const response = await axios.get(`${API_ROOT}/api/user/${userId}`);
    return response.data;
  } catch (error) {
    return null;
  }
}

export async function getGoals(): Promise<any[]> {
  try {
    const response = await axios.get(`${API_ROOT}/api/Goal`);
    return response.data || [];
  } catch (error) {
    return [];
  }
}

// FIXED: Defaulting goalData to an empty object makes it optional, 
// matching how GoalsSection.tsx calls it with 0 arguments.
export async function createGoal(goalData: any = {}): Promise<any> {
  try {
    const response = await axios.post(`${API_ROOT}/api/Goal`, goalData);
    return response.data;
  } catch (error) {
    return null;
  }
}

export async function getTransactions(): Promise<any[]> {
  try {
    const response = await axios.get(`${API_ROOT}/api/transactions`);
    return response.data || [];
  } catch (error) {
    return [];
  }
}

/**
 * Updates a goal item on the backend using a PUT request
 * Handled with an 'any' type payload to align with local schemas smoothly
 */
export async function updateGoal(goalId: string, updatedGoal: any): Promise<boolean> {
  try {
    const response = await axios.put(`${API_ROOT}/api/Goal/${goalId}`, updatedGoal);
    return response.status >= 200 && response.status < 300;
  } catch (error: any) {
    console.error("Error updating goal:", error);
    return false;
  }
}

/**
 * Generic PUT request helper
 */
export async function putRequest<T>(url: string, data: any): Promise<T> {
  try {
    const response = await axios.put<T>(url, data);
    return response.data;
  } catch (error: any) {
    console.error("Error in generic putRequest:", error);
    throw error;
  }
}