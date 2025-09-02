import { Alert } from "react-native";

// Notification types
export const NOTIFICATION_TYPES = {
  SUCCESS: "success",
  INFO: "info",
  WARNING: "warning",
  ERROR: "error",
  ATTENDANCE: "attendance",
  TASK: "task",
  SYSTEM: "system",
};

// Notification priorities
export const NOTIFICATION_PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  CRITICAL: "critical",
};

class NotificationService {
  constructor() {
    this.listeners = new Set();
    this.notifications = [];
    this.maxNotifications = 100;
  }

  // Add a notification listener
  addListener(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  // Remove a notification listener
  removeListener(callback) {
    this.listeners.delete(callback);
  }

  // Notify all listeners
  notifyListeners() {
    this.listeners.forEach((callback) => {
      try {
        callback([...this.notifications]);
      } catch (error) {
        console.error("Error in notification listener:", error);
      }
    });
  }

  // Add a new notification
  addNotification(notification) {
    const newNotification = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      read: false,
      ...notification,
    };

    this.notifications.unshift(newNotification);

    // Keep only the latest notifications
    if (this.notifications.length > this.maxNotifications) {
      this.notifications = this.notifications.slice(0, this.maxNotifications);
    }

    this.notifyListeners();

    // Show immediate alert for high priority notifications
    if (notification.priority === NOTIFICATION_PRIORITIES.CRITICAL) {
      this.showImmediateAlert(newNotification);
    }

    return newNotification;
  }

  // Show immediate alert for critical notifications
  showImmediateAlert(notification) {
    Alert.alert(
      notification.title,
      notification.message,
      [
        {
          text: "View",
          onPress: () => {
            // Handle notification tap
            this.markAsRead(notification.id);
          },
        },
        {
          text: "Dismiss",
          style: "cancel",
        },
      ],
      { cancelable: false }
    );
  }

  // Mark notification as read
  markAsRead(notificationId) {
    const notification = this.notifications.find(
      (n) => n.id === notificationId
    );
    if (notification) {
      notification.read = true;
      this.notifyListeners();
    }
  }

  // Mark all notifications as read
  markAllAsRead() {
    this.notifications.forEach((notification) => {
      notification.read = true;
    });
    this.notifyListeners();
  }

  // Remove a notification
  removeNotification(notificationId) {
    this.notifications = this.notifications.filter(
      (n) => n.id !== notificationId
    );
    this.notifyListeners();
  }

  // Clear all notifications
  clearAll() {
    this.notifications = [];
    this.notifyListeners();
  }

  // Get unread notifications count
  getUnreadCount() {
    return this.notifications.filter((n) => !n.read).length;
  }

  // Get notifications by type
  getByType(type) {
    return this.notifications.filter((n) => n.type === type);
  }

  // Get notifications by priority
  getByPriority(priority) {
    return this.notifications.filter((n) => n.priority === priority);
  }

  // Convenience methods for common notification types
  success(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.SUCCESS,
      priority: NOTIFICATION_PRIORITIES.LOW,
      title,
      message,
      ...options,
    });
  }

  info(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.INFO,
      priority: NOTIFICATION_PRIORITIES.LOW,
      title,
      message,
      ...options,
    });
  }

  warning(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.WARNING,
      priority: NOTIFICATION_PRIORITIES.MEDIUM,
      title,
      message,
      ...options,
    });
  }

  error(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.ERROR,
      priority: NOTIFICATION_PRIORITIES.HIGH,
      title,
      message,
      ...options,
    });
  }

  attendance(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.ATTENDANCE,
      priority: NOTIFICATION_PRIORITIES.MEDIUM,
      title,
      message,
      ...options,
    });
  }

  task(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.TASK,
      priority: NOTIFICATION_PRIORITIES.MEDIUM,
      title,
      message,
      ...options,
    });
  }

  system(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.SYSTEM,
      priority: NOTIFICATION_PRIORITIES.HIGH,
      title,
      message,
      ...options,
    });
  }

  // Critical system notification
  critical(title, message, options = {}) {
    return this.addNotification({
      type: NOTIFICATION_TYPES.SYSTEM,
      priority: NOTIFICATION_PRIORITIES.CRITICAL,
      title,
      message,
      ...options,
    });
  }

  // Employee-related notifications
  employeeAdded(employeeName) {
    return this.success(
      "Employee Added",
      `${employeeName} has been successfully added to the system.`,
      { category: "employee" }
    );
  }

  employeeUpdated(employeeName) {
    return this.info(
      "Employee Updated",
      `${employeeName}'s information has been updated.`,
      { category: "employee" }
    );
  }

  employeeDeleted(employeeName) {
    return this.warning(
      "Employee Removed",
      `${employeeName} has been removed from the system.`,
      { category: "employee" }
    );
  }

  cardAssigned(employeeName, cardId) {
    return this.info(
      "Card ID Assigned",
      `Card ID ${cardId} has been assigned to ${employeeName}.`,
      { category: "card" }
    );
  }

  cardRemoved(employeeName) {
    return this.warning(
      "Card ID Removed",
      `Card ID has been removed from ${employeeName}.`,
      { category: "card" }
    );
  }

  taskAssigned(employeeName, taskName) {
    return this.info(
      "Task Assigned",
      `Task "${taskName}" has been assigned to ${employeeName}.`,
      { category: "task" }
    );
  }

  bulkOperation(operation, count) {
    return this.info(
      "Bulk Operation",
      `${operation} completed for ${count} employee(s).`,
      { category: "bulk" }
    );
  }

  // System notifications
  systemError(error) {
    return this.critical(
      "System Error",
      `A system error has occurred: ${error}`,
      { category: "system" }
    );
  }

  databaseConnection(status) {
    const isConnected = status === "connected";
    return this[isConnected ? "success" : "critical"](
      "Database Connection",
      `Database ${isConnected ? "connected" : "connection lost"}.`,
      { category: "system" }
    );
  }

  mqttConnection(status) {
    const isConnected = status === "connected";
    return this[isConnected ? "info" : "warning"](
      "MQTT Connection",
      `MQTT broker ${isConnected ? "connected" : "disconnected"}.`,
      { category: "system" }
    );
  }

  // Attendance notifications
  attendanceRecorded(employeeName, action) {
    return this.attendance(
      "Attendance Recorded",
      `${employeeName} has ${action} at ${new Date().toLocaleTimeString()}.`,
      { category: "attendance" }
    );
  }

  attendanceError(employeeName, error) {
    return this.error(
      "Attendance Error",
      `Failed to record attendance for ${employeeName}: ${error}`,
      { category: "attendance" }
    );
  }

  // Configuration notifications
  configurationUpdated(type, name) {
    return this.info(
      "Configuration Updated",
      `${type} "${name}" has been updated.`,
      { category: "configuration" }
    );
  }

  configurationDeleted(type, name) {
    return this.warning(
      "Configuration Deleted",
      `${type} "${name}" has been removed.`,
      { category: "configuration" }
    );
  }
}

// Create and export a singleton instance
const notificationService = new NotificationService();
export default notificationService;
