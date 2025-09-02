// EmployeeListUtils.js
// Utilities for searching, sorting, and filtering employee lists

/**
 * Filter employees by search query across multiple fields.
 * @param {Array} employees - List of employee objects
 * @param {string} query - Search query
 * @returns {Array} Filtered employees
 */
export function filterEmployees(employees, query) {
  if (!query.trim()) return employees;
  const q = query.toLowerCase();
  return employees.filter((emp) => {
    return (
      (emp.name && emp.name.toLowerCase().includes(q)) ||
      (emp.id && emp.id.toLowerCase().includes(q)) ||
      (emp.nrc && emp.nrc.toLowerCase().includes(q)) ||
      (emp.role && emp.role.toLowerCase().includes(q)) ||
      (emp.task && emp.task.toLowerCase().includes(q)) ||
      (emp.location && emp.location.toLowerCase().includes(q)) ||
      (emp.shift && emp.shift.toLowerCase().includes(q)) ||
      (emp.contact && emp.contact.toLowerCase().includes(q)) ||
      (emp.address && emp.address.toLowerCase().includes(q))
    );
  });
}
/**
 * Sort employees by a given field and order.
 * @param {Array} employees - List of employee objects
 * @param {string} field - Field to sort by (e.g., 'name', 'id', 'role', 'shift', 'location', 'dateAdded')
 * @param {'asc'|'desc'} order - Sort order
 * @returns {Array} Sorted employees
 */
export function sortEmployees(employees, field, order = "asc") {
  if (!field) return employees;
  const sorted = [...employees].sort((a, b) => {
    let aValue = a[field] || "";
    let bValue = b[field] || "";
    // For dateAdded, compare as dates if present
    if (field === "dateAdded" && aValue && bValue) {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
      return order === "asc" ? aValue - bValue : bValue - aValue;
    }
    // Compare as strings (case-insensitive)
    aValue = aValue.toString().toLowerCase();
    bValue = bValue.toString().toLowerCase();
    if (aValue < bValue) return order === "asc" ? -1 : 1;
    if (aValue > bValue) return order === "asc" ? 1 : -1;
    return 0;
  });
  return sorted;
}

// Placeholder for future sort and filter utilities
