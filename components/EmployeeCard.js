import { View, Text, StyleSheet } from "react-native";
import theme from "../constants/theme";

const getStatusColor = (status) => {
  switch (status) {
    case "working":
      return theme.primary; // Green 800
    case "idle":
      return theme.warning; // Amber 800
    case "off-duty":
      return theme.textSecondary; // Blue Grey
    default:
      return theme.info; // Blue 600
  }
};

const EmployeeCard = ({ employee }) => {
  const { name, role, shift } = employee.employeeInfo;
  const { status, currentTask, assignedZone } = employee.workStatus;
  const { checkInTime, checkOutTime, method, location, hoursWorked } =
    employee.attendance;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.name}>{name}</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(status) },
          ]}
        >
          <Text style={styles.statusText}>{status.toUpperCase()}</Text>
        </View>
      </View>

      <Text style={styles.role}>
        {role} - {shift} Shift
      </Text>
      <Text style={styles.task}>
        Task: {currentTask || "-"} | Zone: {assignedZone || "-"}
      </Text>

      <View style={styles.row}>
        <Text style={styles.label}>Check-In:</Text>
        <Text style={styles.value}>
          {new Date(checkInTime).toLocaleTimeString()}
        </Text>
      </View>
      {checkOutTime ? (
        <View style={styles.row}>
          <Text style={styles.label}>Check-Out:</Text>
          <Text style={styles.value}>
            {new Date(checkOutTime).toLocaleTimeString()}
          </Text>
        </View>
      ) : null}

      <View style={styles.row}>
        <Text style={styles.label}>Method:</Text>
        <Text style={styles.value}>
          {method} @ {location}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Hours Worked:</Text>
        <Text style={styles.value}>{hoursWorked} hrs</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.cardBackground,
    padding: 15,
    borderRadius: 9,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 5,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: theme.textPrimary,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 11,
  },
  statusText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 12,
  },
  role: {
    color: theme.textSecondary,
    fontSize: 14,
    marginTop: 4,
    marginBottom: 6,
  },
  task: {
    marginBottom: 8,
    color: theme.textPrimary,
  },
  row: {
    flexDirection: "row",
    marginTop: 4,
  },
  label: {
    width: 100,
    color: theme.textSecondary,
  },
  value: {
    color: theme.textPrimary,
  },
});

export default EmployeeCard;
