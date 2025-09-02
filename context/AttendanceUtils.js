import {
  format,
  addDays,
  isSunday,
  isBefore,
  startOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  isSameMonth,
  isSameWeek,
  parse,
} from "date-fns";

// --- Attendance Utilities ---

// Calculate hours worked for a single day (array of times)
export function calculateHoursWorked(times) {
  if (!Array.isArray(times) || times.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < times.length - 1; i += 2) {
    const [inHour, inMin] = times[i].split(":").map(Number);
    const [outHour, outMin] = times[i + 1].split(":").map(Number);
    const inDate = new Date(2000, 0, 1, inHour, inMin);
    const outDate = new Date(2000, 0, 1, outHour, outMin);
    total += (outDate - inDate) / (1000 * 60 * 60); // hours
  }
  return Math.max(0, Math.round(total * 100) / 100);
}

// Helper function to create a date string in local timezone
function createLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const result = `${year}/${month}/${day}`;

  // Debug logging
  console.log(`[AttendanceUtils] Creating local date string:`, {
    inputDate: date,
    inputISO: date.toISOString(),
    inputLocal: date.toLocaleDateString(),
    result: result,
  });

  return result;
}

// Get attendance for a week (returns array of {date, status, times})
export function getWeekAttendance(attendance, weekDate = new Date()) {
  // Add null check for attendance parameter
  if (!attendance || typeof attendance !== "object") {
    attendance = {};
  }

  const start = startOfWeek(weekDate, { weekStartsOn: 1 }); // Monday
  const end = endOfWeek(weekDate, { weekStartsOn: 1 });
  const today = startOfDay(new Date());
  let days = [];

  for (let d = start; isBefore(d, addDays(end, 1)); d = addDays(d, 1)) {
    if (isSunday(d)) continue;

    // Use local date string to avoid timezone issues
    const dateStr = createLocalDateString(d);

    if (isBefore(today, d)) {
      days.push({ date: dateStr, status: "", times: [] });
      continue;
    }

    const entry = attendance[dateStr];
    days.push({
      date: dateStr,
      status:
        entry === "absent"
          ? "Absent"
          : Array.isArray(entry)
          ? "Present"
          : "Absent",
      times: Array.isArray(entry) ? entry : [],
    });
  }
  return days;
}

// Get attendance for a month (returns array of {date, status, times})
export function getMonthAttendance(attendance, year, month) {
  // Add null check for attendance parameter
  if (!attendance || typeof attendance !== "object") {
    attendance = {};
  }

  // month: 1-based (1=Jan)
  const start = startOfMonth(new Date(year, month - 1, 1));
  const end = endOfMonth(start);
  const today = startOfDay(new Date());
  let days = [];

  for (let d = start; isBefore(d, addDays(end, 1)); d = addDays(d, 1)) {
    if (isSunday(d)) continue;

    // Use local date string to avoid timezone issues
    const dateStr = createLocalDateString(d);

    if (isBefore(today, d)) {
      days.push({ date: dateStr, status: "", times: [] });
      continue;
    }

    const entry = attendance[dateStr];
    days.push({
      date: dateStr,
      status:
        entry === "absent"
          ? "Absent"
          : Array.isArray(entry)
          ? "Present"
          : "Absent",
      times: Array.isArray(entry) ? entry : [],
    });
  }
  return days;
}

// Get summary for a week/month (array of {date, status, times})
export function getAttendanceSummary(days) {
  // Add null check for days parameter
  if (!Array.isArray(days)) {
    return {
      daysPresent: 0,
      daysAbsent: 0,
      daysLate: 0,
      hoursWorked: 0,
    };
  }

  let present = 0,
    absent = 0,
    late = 0,
    hours = 0;
  for (const day of days) {
    if (day.status === "Present") {
      present++;
      hours += calculateHoursWorked(day.times);
      // Late: first check-in after 08:15
      if (day.times.length > 0) {
        const [h, m] = day.times[0].split(":").map(Number);
        if (h > 8 || (h === 8 && m > 15)) late++;
      }
    } else {
      absent++;
    }
  }
  return {
    daysPresent: present,
    daysAbsent: absent,
    daysLate: late,
    hoursWorked: Math.round(hours * 100) / 100,
  };
}
