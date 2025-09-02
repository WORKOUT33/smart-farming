import AsyncStorage from "@react-native-async-storage/async-storage";
import { generateDemoAttendance } from "./AttendanceUtils";

const API_URL = "http://10.70.33.208:3001/api/employees"; // Change to your backend URL if needed

// Helper to map backend employee to frontend format
function mapEmployee(employee) {
  return {
    ...employee,
    id: employee._id, // for frontend compatibility
    empId: employee.empId, // for badge display
    cardId: employee.cardId, // for RFID card tracking
    // Ensure attendance field exists with a default empty object if not provided
    attendance: employee.attendance || {},
  };
}

// Fetch all employees
export async function getEmployees() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch employees");
  const data = await res.json();
  return data.map(mapEmployee);
}

// Fetch a single employee by id
export async function getEmployeeById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch employee");
  const data = await res.json();
  return mapEmployee(data);
}

// Fetch employee attendance data
export async function getEmployeeAttendance(employeeId, period = "month") {
  const res = await fetch(
    `${API_URL}/${employeeId}/attendance?period=${period}`
  );
  if (!res.ok) throw new Error("Failed to fetch attendance data");
  const data = await res.json();
  return data;
}

// Fetch employee with attendance data
export async function getEmployeeWithAttendance(id) {
  try {
    // Fetch employee and attendance data in parallel
    const [employeeRes, attendanceRes] = await Promise.all([
      fetch(`${API_URL}/${id}`),
      fetch(`${API_URL}/${id}/attendance`),
    ]);

    if (!employeeRes.ok) throw new Error("Failed to fetch employee");
    if (!attendanceRes.ok) throw new Error("Failed to fetch attendance");

    const employee = await employeeRes.json();
    const attendance = await attendanceRes.json();

    // Combine the data
    const employeeWithAttendance = {
      ...employee,
      attendance: attendance,
    };

    return mapEmployee(employeeWithAttendance);
  } catch (error) {
    console.error("Error fetching employee with attendance:", error);
    // Fallback to regular employee fetch
    return getEmployeeById(id);
  }
}

// Get employee by card ID
export async function getEmployeeByCardId(cardId) {
  const res = await fetch(`${API_URL}/card/${cardId}`);
  if (!res.ok) {
    if (res.status === 404) return null; // No employee found with this card ID
    throw new Error("Failed to fetch employee by card ID");
  }
  const data = await res.json();
  return mapEmployee(data);
}

// Add a new employee
export async function addEmployee(employee) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employee),
  });
  if (!res.ok) throw new Error("Failed to add employee");
  const data = await res.json();
  return mapEmployee(data);
}

// Bulk delete (archive) employees
export async function bulkDeleteEmployees(employeeIds) {
  const res = await fetch(`${API_URL}/bulk-delete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeIds }),
  });
  if (!res.ok) throw new Error("Failed to bulk delete employees");
  return await res.json();
}

// Bulk update employees
export async function bulkUpdateEmployees(employeeIds, updateFields) {
  const res = await fetch(`${API_URL}/bulk-update`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ employeeIds, updateFields }),
  });
  if (!res.ok) throw new Error("Failed to bulk update employees");
  return await res.json();
}

// Get archived employees
export async function getArchivedEmployees() {
  const res = await fetch(`${API_URL}/archived`);
  if (!res.ok) throw new Error("Failed to fetch archived employees");
  const data = await res.json();
  return data.map(mapEmployee);
}

// Restore archived employee
export async function restoreEmployee(id) {
  const res = await fetch(`${API_URL}/${id}/restore`, { method: "PATCH" });
  if (!res.ok) throw new Error("Failed to restore employee");
  return await res.json();
}

// Enhanced update employee
export async function updateEmployee(id, updatedFields) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedFields),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || "Failed to update employee");
  }
  const data = await res.json();
  return mapEmployee(data);
}

// Archive (soft-delete) an employee by id
export async function deleteEmployee(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to archive employee");
  return await res.json();
}

// Update employee RFID card ID
export async function updateEmployeeCardId(employeeId, cardId) {
  try {
    console.log(
      `[CARD_SERVICE] Updating card ID for employee ${employeeId} to: ${cardId}`
    );

    const res = await fetch(`${API_URL}/${employeeId}/card`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cardId }),
    });

    console.log(`[CARD_SERVICE] Response status: ${res.status}`);

    if (!res.ok) {
      const errorText = await res.text();
      console.log(`[CARD_SERVICE] Error response: ${errorText}`);

      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.error || "Failed to update card ID");
      } catch (parseError) {
        throw new Error(`Server error: ${res.status} - ${errorText}`);
      }
    }

    const data = await res.json();
    console.log(`[CARD_SERVICE] Success response:`, data);
    return data;
  } catch (error) {
    console.error(`[CARD_SERVICE] Error updating card ID:`, error);
    throw error;
  }
}

// Remove employee RFID card ID
export async function removeEmployeeCardId(employeeId) {
  try {
    console.log(`[CARD_SERVICE] Removing card ID for employee ${employeeId}`);

    const res = await fetch(`${API_URL}/${employeeId}/card`, {
      method: "DELETE",
    });

    console.log(`[CARD_SERVICE] Response status: ${res.status}`);

    if (!res.ok) {
      const errorText = await res.text();
      console.log(`[CARD_SERVICE] Error response: ${errorText}`);

      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.error || "Failed to remove card ID");
      } catch (parseError) {
        throw new Error(`Server error: ${res.status} - ${errorText}`);
      }
    }

    const data = await res.json();
    console.log(`[CARD_SERVICE] Success response:`, data);
    return data;
  } catch (error) {
    console.error(`[CARD_SERVICE] Error removing card ID:`, error);
    throw error;
  }
}
