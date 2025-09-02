const API_URL = "http://10.70.33.208:3001/api/configuration"; // Change to your backend URL if needed

// Generic function to handle API calls
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

// Dashboard - Get all configuration data
export const getAllConfiguration = async () => {
  const response = await apiCall("/dashboard");
  return response.data;
};

// Task Management
export const createTask = async (taskData) => {
  const response = await apiCall("/tasks", {
    method: "POST",
    body: JSON.stringify(taskData),
  });
  return response.data;
};

export const getTasks = async () => {
  const response = await apiCall("/tasks");
  return response.data;
};

export const getTaskById = async (id) => {
  const response = await apiCall(`/tasks/${id}`);
  return response.data;
};

export const updateTask = async (id, taskData) => {
  const response = await apiCall(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(taskData),
  });
  return response.data;
};

export const deleteTask = async (id) => {
  const response = await apiCall(`/tasks/${id}`, {
    method: "DELETE",
  });
  return response.data;
};

// Location Management
export const createLocation = async (locationData) => {
  const response = await apiCall("/locations", {
    method: "POST",
    body: JSON.stringify(locationData),
  });
  return response.data;
};

export const getLocations = async () => {
  const response = await apiCall("/locations");
  return response.data;
};

export const getLocationById = async (id) => {
  const response = await apiCall(`/locations/${id}`);
  return response.data;
};

export const updateLocation = async (id, locationData) => {
  const response = await apiCall(`/locations/${id}`, {
    method: "PUT",
    body: JSON.stringify(locationData),
  });
  return response.data;
};

export const deleteLocation = async (id) => {
  const response = await apiCall(`/locations/${id}`, {
    method: "DELETE",
  });
  return response.data;
};

// Role Management
export const createRole = async (roleData) => {
  const response = await apiCall("/roles", {
    method: "POST",
    body: JSON.stringify(roleData),
  });
  return response.data;
};

export const getRoles = async () => {
  const response = await apiCall("/roles");
  return response.data;
};

export const getRoleById = async (id) => {
  const response = await apiCall(`/roles/${id}`);
  return response.data;
};

export const updateRole = async (id, roleData) => {
  const response = await apiCall(`/roles/${id}`, {
    method: "PUT",
    body: JSON.stringify(roleData),
  });
  return response.data;
};

export const deleteRole = async (id) => {
  const response = await apiCall(`/roles/${id}`, {
    method: "DELETE",
  });
  return response.data;
};

// Shift Management - Fixed shifts only
export const getShifts = async () => {
  // Return fixed shifts instead of API call
  return [
    { _id: "day", name: "Day", isActive: true },
    { _id: "night", name: "Night", isActive: true },
  ];
};
