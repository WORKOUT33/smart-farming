import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import theme from "../../../constants/theme";
import AppText from "../../../components/AppText";
import { getEmployeeById } from "../../../context/EmployeeService";
import { calculateHoursWorked } from "../../../context/AttendanceUtils";

const DayActivityScreen = () => {
  const router = useRouter();
  const { employeeId, date } = useLocalSearchParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const [hoursWorked, setHoursWorked] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const emp = await getEmployeeById(employeeId);
      setEmployee(emp);

      // Debug logging for date handling
      console.log(`[DayActivity] Received date param: ${date}`);
      console.log(`[DayActivity] Employee data:`, emp);
      console.log(`[DayActivity] Employee attendance:`, emp?.attendance);

      if (emp && emp.attendance && emp.attendance[date]) {
        const times = emp.attendance[date];
        console.log(`[DayActivity] Found attendance for date ${date}:`, times);

        if (Array.isArray(times)) {
          // Build events list
          let evts = [];
          for (let i = 0; i < times.length; i++) {
            evts.push({
              type: i % 2 === 0 ? "in" : "out",
              label: i % 2 === 0 ? "Check in" : "Check out",
              time: times[i],
            });
          }
          setEvents(evts);
          setHoursWorked(calculateHoursWorked(times));
          console.log(`[DayActivity] Created events:`, evts);
        } else {
          setEvents([]);
          setHoursWorked(0);
        }
      } else {
        console.log(`[DayActivity] No attendance data found for date ${date}`);
        setEvents([]);
        setHoursWorked(0);
      }
      setLoading(false);
    };
    if (employeeId && date) fetchData();
  }, [employeeId, date]);

  // Format date for display
  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return "Unknown Date";

    try {
      const [year, month, day] = dateStr.split("/");
      const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));

      const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      return date.toLocaleDateString("en-US", options);
    } catch (error) {
      return dateStr;
    }
  };

  // Format time for display
  const formatTime = (timeStr) => {
    if (!timeStr) return "--:--";

    try {
      const [hours, minutes] = timeStr.split(":");
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? "PM" : "AM";
      const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
      return `${displayHour}:${minutes} ${ampm}`;
    } catch (error) {
      return timeStr;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={theme.primary} barStyle="light-content" />

      {/* Enhanced Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.white} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <AppText variant="h3" color="white">
            Day Activities
          </AppText>
          {employee && (
            <AppText
              variant="bodyMedium"
              color="white"
              style={{ opacity: 0.9 }}
            >
              {employee.firstName} {employee.lastName}
            </AppText>
          )}
        </View>
        <View style={{ width: 24 }} />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.primary} />
          <AppText
            variant="bodyMedium"
            color="textSecondary"
            style={styles.loadingText}
          >
            Loading attendance data...
          </AppText>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Date Display Card */}
          <View style={styles.dateCard}>
            <View style={styles.dateIconContainer}>
              <FontAwesome5
                name="calendar-day"
                size={24}
                color={theme.primary}
              />
            </View>
            <View style={styles.dateContent}>
              <AppText variant="label" color="textSecondary">
                Date
              </AppText>
              <AppText variant="h5" color="textPrimary">
                {formatDisplayDate(date)}
              </AppText>
            </View>
          </View>

          {/* Hours Worked Card */}
          <View style={styles.hoursCard}>
            <View style={styles.hoursIconContainer}>
              <FontAwesome5 name="clock" size={24} color={theme.white} />
            </View>
            <View style={styles.hoursContent}>
              <AppText variant="label" color="white" style={{ opacity: 0.9 }}>
                Total Hours Worked
              </AppText>
              <AppText variant="h2" color="white">
                {hoursWorked.toFixed(2)} hrs
              </AppText>
            </View>
            <View style={styles.hoursBadge}>
              <AppText variant="caption" color="white">
                {hoursWorked >= 8
                  ? "Full Day"
                  : hoursWorked >= 4
                  ? "Half Day"
                  : "Partial"}
              </AppText>
            </View>
          </View>

          {/* Events Section */}
          <View style={styles.eventsSection}>
            <View style={styles.sectionHeader}>
              <FontAwesome5
                name="list-ul"
                size={20}
                color={theme.textPrimary}
              />
              <AppText
                variant="h4"
                color="textPrimary"
                style={styles.sectionTitle}
              >
                Activity Timeline
              </AppText>
            </View>

            {events.length === 0 ? (
              <View style={styles.noEventsContainer}>
                <FontAwesome5
                  name="calendar-times"
                  size={48}
                  color={theme.textSecondary}
                />
                <AppText
                  variant="h4"
                  color="textPrimary"
                  style={styles.noEventsTitle}
                >
                  No Activities
                </AppText>
                <AppText
                  variant="bodyMedium"
                  color="textSecondary"
                  style={styles.noEventsSubtitle}
                >
                  No check-in/check-out records for this day.
                </AppText>
              </View>
            ) : (
              <View style={styles.eventsList}>
                {events.map((event, idx) => (
                  <View key={idx} style={styles.eventCard}>
                    <View
                      style={[
                        styles.eventIconContainer,
                        {
                          backgroundColor:
                            event.type === "in" ? theme.success : theme.alert,
                        },
                      ]}
                    >
                      {event.type === "in" ? (
                        <MaterialIcons
                          name="login"
                          size={20}
                          color={theme.white}
                        />
                      ) : (
                        <MaterialIcons
                          name="logout"
                          size={20}
                          color={theme.white}
                        />
                      )}
                    </View>

                    <View style={styles.eventContent}>
                      <AppText
                        variant="bodyMedium"
                        color="textPrimary"
                        style={styles.eventLabel}
                      >
                        {event.label}
                      </AppText>
                      <AppText
                        variant="bodySmall"
                        color="textSecondary"
                        style={styles.eventTime}
                      >
                        {formatTime(event.time)}
                      </AppText>
                    </View>

                    <View style={styles.eventStatus}>
                      <View
                        style={[
                          styles.statusDot,
                          {
                            backgroundColor:
                              event.type === "in" ? theme.success : theme.alert,
                          },
                        ]}
                      />
                      <AppText
                        variant="caption"
                        color={event.type === "in" ? "success" : "alert"}
                        style={styles.statusText}
                      >
                        {event.type === "in" ? "In" : "Out"}
                      </AppText>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Summary Card */}
          {events.length > 0 && (
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <FontAwesome5
                  name="chart-bar"
                  size={20}
                  color={theme.textPrimary}
                />
                <AppText
                  variant="h5"
                  color="textPrimary"
                  style={styles.summaryTitle}
                >
                  Daily Summary
                </AppText>
              </View>

              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <AppText
                    variant="caption"
                    color="textSecondary"
                    style={styles.summaryLabel}
                  >
                    Check-ins
                  </AppText>
                  <AppText
                    variant="h4"
                    color="primary"
                    style={styles.summaryValue}
                  >
                    {events.filter((e) => e.type === "in").length}
                  </AppText>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryItem}>
                  <AppText
                    variant="caption"
                    color="textSecondary"
                    style={styles.summaryLabel}
                  >
                    Check-outs
                  </AppText>
                  <AppText
                    variant="h4"
                    color="primary"
                    style={styles.summaryValue}
                  >
                    {events.filter((e) => e.type === "out").length}
                  </AppText>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryItem}>
                  <AppText
                    variant="caption"
                    color="textSecondary"
                    style={styles.summaryLabel}
                  >
                    Total Events
                  </AppText>
                  <AppText
                    variant="h4"
                    color="primary"
                    style={styles.summaryValue}
                  >
                    {events.length}
                  </AppText>
                </View>
              </View>
            </View>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    backgroundColor: theme.primary,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  headerButton: {
    padding: 4,
    marginBottom: 8,
  },
  headerContent: {
    alignItems: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 16,
    textAlign: "center",
  },
  scrollContainer: {
    padding: 16,
    paddingBottom: 32,
  },
  dateCard: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dateIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  dateContent: {
    flex: 1,
  },
  hoursCard: {
    backgroundColor: theme.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  hoursIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  hoursContent: {
    flex: 1,
  },
  hoursBadge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  eventsSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    marginLeft: 12,
  },
  noEventsContainer: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 40,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  noEventsTitle: {
    marginTop: 16,
    marginBottom: 8,
  },
  noEventsSubtitle: {
    textAlign: "center",
    lineHeight: 22,
  },
  eventsList: {
    gap: 12,
  },
  eventCard: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  eventIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  eventContent: {
    flex: 1,
  },
  eventLabel: {
    marginBottom: 4,
  },
  eventStatus: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    textTransform: "uppercase",
  },
  summaryCard: {
    backgroundColor: theme.white,
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  summaryTitle: {
    marginLeft: 12,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  summaryItem: {
    flex: 1,
    alignItems: "center",
  },
  summaryLabel: {
    marginBottom: 4,
    textAlign: "center",
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.textSecondary,
    opacity: 0.2,
  },
});

export default DayActivityScreen;
