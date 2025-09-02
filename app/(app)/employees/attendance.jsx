import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import FormInput from "../../../components/FormInput";
import SelectionModal from "../../../components/SelectionModal";
import { getEmployeeWithAttendance } from "../../../context/EmployeeService";
import {
  getWeekAttendance,
  getMonthAttendance,
  getAttendanceSummary,
  calculateHoursWorked,
} from "../../../context/AttendanceUtils";
import { format, parse } from "date-fns";

const YEARS = ["2025", "2024", "2023"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const InfoRow = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoLabel}>{label}</Text>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const WeeklyView = ({ attendance, onDayPress }) => {
  // Add null check and default to empty object if attendance is undefined
  const safeAttendance = attendance || {};
  const weekDays = getWeekAttendance(safeAttendance);
  const summary = getAttendanceSummary(weekDays);

  // Safety check for weekDays
  if (!Array.isArray(weekDays) || weekDays.length === 0) {
    return (
      <View style={styles.contentView}>
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataSubtitle}>No weekly data available</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.contentView}>
      <View style={styles.summaryCard}>
        <InfoRow label="Hours worked" value={summary.hoursWorked} />
        <InfoRow label="Days worked" value={summary.daysPresent} />
        <InfoRow label="Days Absent" value={summary.daysAbsent} />
      </View>

      <View style={styles.tableContainer}>
        <View style={styles.tableHeader}>
          <Text style={styles.headerText}>Date</Text>
          <Text style={styles.headerText}>Status</Text>
          <Text style={styles.headerText}>Report</Text>
          <Text style={styles.headerText}>Knock Off</Text>
          <Text style={styles.headerText}>Hours</Text>
        </View>

        <View style={styles.tableBody}>
          {weekDays.map((day, index) => {
            try {
              const report = day.times && day.times[0] ? day.times[0] : "-";
              const knockOff =
                day.times && day.times.length > 1
                  ? day.times[day.times.length - 1]
                  : "-";
              const hours =
                day.status === "Present" && day.times
                  ? calculateHoursWorked(day.times)
                  : 0;

              return (
                <TouchableOpacity
                  key={day.date || index}
                  style={[
                    styles.tableRow,
                    index % 2 === 0 && styles.tableRowEven,
                  ]}
                  onPress={() => onDayPress(day)}
                >
                  <View style={styles.cellContainer}>
                    <Text style={styles.cellText}>
                      {day.date ? day.date.slice(-5) : "N/A"}
                    </Text>
                  </View>

                  <View style={styles.cellContainer}>
                    <View
                      style={[
                        styles.statusBadge,
                        day.status === "Present"
                          ? styles.statusPresent
                          : styles.statusAbsent,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          day.status === "Present"
                            ? styles.statusTextPresent
                            : styles.statusTextAbsent,
                        ]}
                      >
                        {day.status || "Unknown"}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cellContainer}>
                    <Text style={styles.cellText}>{report}</Text>
                  </View>

                  <View style={styles.cellContainer}>
                    <Text style={styles.cellText}>{knockOff}</Text>
                  </View>

                  <View style={styles.cellContainer}>
                    <Text
                      style={[
                        styles.cellText,
                        styles.hoursText,
                        hours > 0 && styles.hoursTextPresent,
                      ]}
                    >
                      {hours > 0 ? `${hours}h` : "-"}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            } catch (error) {
              console.error("Error rendering day row:", error, day);
              return (
                <View
                  key={index}
                  style={[styles.tableRow, styles.tableRowError]}
                >
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                </View>
              );
            }
          })}
        </View>
      </View>
    </View>
  );
};

const MonthlyView = ({ attendance, onDayPress }) => {
  const [modal, setModal] = useState({
    visible: false,
    title: "",
    options: [],
    field: "",
  });
  // Default to current month/year
  const today = new Date();
  const [filter, setFilter] = useState({
    year: today.getFullYear().toString(),
    month: MONTHS[today.getMonth()],
  });

  const handleSelect = (value) => {
    setFilter({ ...filter, [modal.field]: value });
    setModal({ ...modal, visible: false });
  };

  // Get month index (1-based)
  const monthIdx = MONTHS.indexOf(filter.month) + 1;
  // Add null check and default to empty object if attendance is undefined
  const safeAttendance = attendance || {};
  const days = getMonthAttendance(
    safeAttendance,
    parseInt(filter.year),
    monthIdx
  );
  const summary = getAttendanceSummary(days);

  // Safety check for days
  if (!Array.isArray(days) || days.length === 0) {
    return (
      <View style={styles.contentView}>
        <View style={styles.filterContainer}>
          <FormInput
            isDropdown
            value={filter.year}
            onPress={() =>
              setModal({
                visible: true,
                title: "Select Year",
                options: YEARS,
                field: "year",
              })
            }
          />
          <FormInput
            isDropdown
            value={filter.month}
            onPress={() =>
              setModal({
                visible: true,
                title: "Select Month",
                options: MONTHS,
                field: "month",
              })
            }
          />
        </View>
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataSubtitle}>
            No monthly data available for {filter.month} {filter.year}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.contentView}>
      <View style={styles.filterContainer}>
        <FormInput
          isDropdown
          value={filter.year}
          onPress={() =>
            setModal({
              visible: true,
              title: "Select Year",
              options: YEARS,
              field: "year",
            })
          }
        />
        <FormInput
          isDropdown
          value={filter.month}
          onPress={() =>
            setModal({
              visible: true,
              title: "Select Month",
              options: MONTHS,
              field: "month",
            })
          }
        />
      </View>

      <View style={styles.summaryCard}>
        <InfoRow label="Hours worked" value={summary.hoursWorked} />
        <InfoRow label="Days worked" value={summary.daysPresent} />
        <InfoRow label="Days Absent" value={summary.daysAbsent} />
      </View>

      <View style={styles.tableContainer}>
        <View style={styles.tableHeader}>
          <Text style={styles.headerText}>Date</Text>
          <Text style={styles.headerText}>Status</Text>
          <Text style={styles.headerText}>Report</Text>
          <Text style={styles.headerText}>Knock Off</Text>
          <Text style={styles.headerText}>Hours</Text>
        </View>

        <View style={styles.tableBody}>
          {days.map((day, index) => {
            try {
              const report = day.times && day.times[0] ? day.times[0] : "-";
              const knockOff =
                day.times && day.times.length > 1
                  ? day.times[day.times.length - 1]
                  : "-";
              const hours =
                day.status === "Present" && day.times
                  ? calculateHoursWorked(day.times)
                  : 0;

              return (
                <TouchableOpacity
                  key={day.date || index}
                  style={[
                    styles.tableRow,
                    index % 2 === 0 && styles.tableRowEven,
                  ]}
                  onPress={() => onDayPress(day)}
                >
                  <View style={styles.cellContainer}>
                    <Text style={styles.cellText}>
                      {day.date
                        ? parse(day.date, "yyyy/MM/dd", new Date()).getDate()
                        : "N/A"}
                    </Text>
                  </View>

                  <View style={styles.cellContainer}>
                    <View
                      style={[
                        styles.statusBadge,
                        day.status === "Present"
                          ? styles.statusPresent
                          : styles.statusAbsent,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          day.status === "Present"
                            ? styles.statusTextPresent
                            : styles.statusTextAbsent,
                        ]}
                      >
                        {day.status || "Unknown"}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.cellContainer}>
                    <Text style={styles.cellText}>{report}</Text>
                  </View>

                  <View style={styles.cellContainer}>
                    <Text style={styles.cellText}>{knockOff}</Text>
                  </View>

                  <View style={styles.cellContainer}>
                    <Text
                      style={[
                        styles.cellText,
                        styles.hoursText,
                        hours > 0 && styles.hoursTextPresent,
                      ]}
                    >
                      {hours > 0 ? `${hours}h` : "-"}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            } catch (error) {
              console.error("Error rendering monthly day row:", error, day);
              return (
                <View
                  key={index}
                  style={[styles.tableRow, styles.tableRowError]}
                >
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                  <Text style={styles.errorText}>Error</Text>
                </View>
              );
            }
          })}
        </View>
      </View>

      <SelectionModal
        visible={modal.visible}
        title={modal.title}
        options={modal.options}
        onSelect={handleSelect}
        onClose={() => setModal({ ...modal, visible: false })}
      />
    </View>
  );
};

const AttendanceSummaryScreen = () => {
  const router = useRouter();
  const { employeeId } = useLocalSearchParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeView, setActiveView] = useState("weekly"); // 'weekly' or 'monthly'

  useEffect(() => {
    const fetchEmployee = async () => {
      setLoading(true);
      try {
        const emp = await getEmployeeWithAttendance(employeeId);
        console.log("Employee data received:", emp);
        console.log("Employee attendance:", emp?.attendance);
        setEmployee(emp);
      } catch (error) {
        console.error("Error fetching employee:", error);
      } finally {
        setLoading(false);
      }
    };
    if (employeeId) fetchEmployee();
  }, [employeeId]);

  const handleDayPress = (day) => {
    try {
      // Validate day data before navigation
      if (!day || !day.date) {
        console.warn("Invalid day data for navigation:", day);
        return;
      }

      // Pass day data to day-activity screen (could use router params or context)
      router.push({
        pathname: "/employees/day-activity",
        params: {
          employeeId,
          date: day.date,
        },
      });
    } catch (error) {
      console.error("Error navigating to day activity:", error);
    }
  };

  if (loading || !employee) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      </SafeAreaView>
    );
  }

  // Check if employee has attendance data
  if (!employee.attendance || Object.keys(employee.attendance).length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
        {/* Custom Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.headerButton}
          >
            <Ionicons name="arrow-back" size={24} color={theme.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Attendance Summary</Text>
          <View style={{ width: 24 }} />
          {/* Spacer */}
        </View>

        <View style={styles.noDataContainer}>
          <Ionicons
            name="calendar-outline"
            size={64}
            color={theme.textSecondary}
          />
          <Text style={styles.noDataTitle}>No Attendance Data</Text>
          <Text style={styles.noDataSubtitle}>
            {employee.empId
              ? `Employee ${employee.empId} doesn't have any attendance records yet.`
              : "No attendance records found for this employee."}
          </Text>
          <Text style={styles.noDataSubtitle}>
            Attendance data will appear here once the employee starts using the
            system.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Attendance Summary</Text>
        <View style={{ width: 24 }} />
        {/* Spacer */}
      </View>

      {/* View Toggle */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            activeView === "weekly" && styles.activeButton,
          ]}
          onPress={() => setActiveView("weekly")}
        >
          <Text
            style={[
              styles.toggleButtonText,
              activeView === "weekly" && styles.activeButtonText,
            ]}
          >
            Weekly
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            activeView === "monthly" && styles.activeButton,
          ]}
          onPress={() => setActiveView("monthly")}
        >
          <Text
            style={[
              styles.toggleButtonText,
              activeView === "monthly" && styles.activeButtonText,
            ]}
          >
            Monthly
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Conditional Content */}
        {activeView === "weekly" ? (
          <WeeklyView
            attendance={employee.attendance}
            onDayPress={handleDayPress}
          />
        ) : (
          <MonthlyView
            attendance={employee.attendance}
            onDayPress={handleDayPress}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: theme.primary,
  },
  headerButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: theme.white,
  },
  toggleContainer: {
    flexDirection: "row",
    backgroundColor: theme.cardBackground,
    margin: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.primary,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleButtonText: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.primary,
  },
  activeButton: {
    backgroundColor: theme.primary,
    borderRadius: 7,
  },
  activeButtonText: {
    color: theme.white,
  },
  contentView: {
    paddingHorizontal: 16,
    paddingBottom: 16, // Ensure space at the bottom
  },
  filterContainer: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 6,
  },
  summaryCard: {
    backgroundColor: theme.cardBackground,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  infoLabel: {
    fontSize: 16,
    color: theme.textSecondary,
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.textPrimary,
  },

  // Enhanced Table Styles
  tableContainer: {
    backgroundColor: theme.white,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    overflow: "hidden",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: theme.primary,
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  headerText: {
    flex: 1,
    textAlign: "center",
    color: theme.white,
    fontSize: 14,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  tableBody: {
    // Table body container
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    minHeight: 60,
  },
  tableRowEven: {
    backgroundColor: "#FAFAFA",
  },
  tableRowError: {
    backgroundColor: "#FFF5F5",
    borderBottomColor: "#FEE2E2",
  },
  cellContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  cellText: {
    fontSize: 14,
    color: theme.textSecondary,
    fontWeight: "500",
    textAlign: "center",
  },
  hoursText: {
    fontWeight: "600",
  },
  hoursTextPresent: {
    color: theme.primary,
  },

  // Status Badge Styles
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    minWidth: 80,
    alignItems: "center",
  },
  statusPresent: {
    backgroundColor: "#E8F5E8",
    borderWidth: 1,
    borderColor: "#C6E6C6",
  },
  statusAbsent: {
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statusTextPresent: {
    color: "#059669",
  },
  statusTextAbsent: {
    color: "#DC2626",
  },

  // Error Styles
  errorText: {
    flex: 1,
    textAlign: "center",
    color: theme.alert,
    fontStyle: "italic",
    fontSize: 12,
  },

  // No Data Styles
  noDataContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
    backgroundColor: theme.white,
    borderRadius: 12,
    marginTop: 20,
  },
  noDataTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: theme.textPrimary,
    marginTop: 10,
  },
  noDataSubtitle: {
    fontSize: 16,
    color: theme.textSecondary,
    textAlign: "center",
    marginTop: 5,
    lineHeight: 22,
  },
});

export default AttendanceSummaryScreen;
