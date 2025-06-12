export const employees = [
  {
    employeeId: "EMP001",
    timestamp: "2025-06-09T08:00:00",
    employeeInfo: {
      name: "Alice Zulu",
      role: "Field Worker",
      shift: "Morning",
    },
    workStatus: {
      status: "working",
      currentTask: "Crop irrigation",
      assignedZone: "Zone B",
    },
    attendance: {
      checkInTime: "2025-06-09T08:00:00Z",
      checkOutTime: "2025-06-09T16:00:00Z",
      method: "RFID",
      location: "East Gate",
      hoursWorked: 8,
      overtime: 0,
    },
  },
  {
    employeeId: "EMP002",
    timestamp: "2025-06-09T09:00:00",
    employeeInfo: {
      name: "Brian Tembo",
      role: "Technician",
      shift: "Day",
    },
    workStatus: {
      status: "idle",
      currentTask: "",
      assignedZone: "",
    },
    attendance: {
      checkInTime: "2025-06-09T09:00:00Z",
      checkOutTime: "",
      method: "RFID",
      location: "Main Office",
      hoursWorked: 0,
      overtime: 0,
    },
  },
  {
    employeeId: "EMP003",
    timestamp: "2025-06-09T10:00:00",
    employeeInfo: {
      name: "Chipo Mwale",
      role: "Supervisor",
      shift: "Evening",
    },
    workStatus: {
      status: "working",
      currentTask: "Monitoring",
      assignedZone: "Zone A",
    },
    attendance: {
      checkInTime: "2025-06-09T10:00:00Z",
      checkOutTime: "",
      method: "Manual",
      location: "Control Room",
      hoursWorked: 0,
      overtime: 0,
    },
  },
  {
    employeeId: "EMP004",
    timestamp: "2025-06-09T07:45:00",
    employeeInfo: {
      name: "David Phiri",
      role: "Security",
      shift: "Night",
    },
    workStatus: {
      status: "working",
      currentTask: "Patrolling",
      assignedZone: "North Fence",
    },
    attendance: {
      checkInTime: "2025-06-09T07:45:00Z",
      checkOutTime: "",
      method: "RFID",
      location: "North Gate",
      hoursWorked: 0,
      overtime: 0,
    },
  },
];

export const equipment = [
  {
    equipmentId: "EQP001",
    equipementName: "Tractor A1",
    location: {
      coordinates: { lat: -15.4165, lng: 28.2826 },
      accuracy: 5.0,
      altitude: 1250.0,
      speed: 15.5,
      heading: 40,
    },
    goefencing: {
      insideWorkArea: true,
      currentGeofence: "Main farm",
      geofenceAlerts: [],
    },
  },
  {
    equipmentId: "EQP002",
    equipementName: "Sprayer B2",
    location: {
      coordinates: { lat: -15.418, lng: 28.2811 },
      accuracy: 3.0,
      altitude: 1248.0,
      speed: 0.0,
      heading: 0,
    },
    goefencing: {
      insideWorkArea: false,
      currentGeofence: "Outside",
      geofenceAlerts: ["Exited Main farm at 10:15AM"],
    },
  },
  {
    equipmentId: "EQP003",
    equipementName: "Plough C3",
    location: {
      coordinates: { lat: -15.4172, lng: 28.285 },
      accuracy: 4.5,
      altitude: 1247.5,
      speed: 12.0,
      heading: 70,
    },
    goefencing: {
      insideWorkArea: true,
      currentGeofence: "Zone C",
      geofenceAlerts: [],
    },
  },
  {
    equipmentId: "EQP004",
    equipementName: "Harvester D4",
    location: {
      coordinates: { lat: -15.42, lng: 28.284 },
      accuracy: 2.0,
      altitude: 1251.2,
      speed: 6.5,
      heading: 110,
    },
    goefencing: {
      insideWorkArea: true,
      currentGeofence: "Zone A",
      geofenceAlerts: [],
    },
  },
];

export const smartFence = [
  {
    deviceId: "FENCE001",
    timeStamp: "2025-06-09T05:30:00",
    location: {
      fenceSection: "North Gate",
      coordinates: { lat: -15.416, lng: 28.2805 },
      sectorId: "SEC001",
    },
    sensors: {
      vibrationLevel: 0.3,
      voltage: 12.5,
      current: 0.4,
      resistence: 30.0,
      temperature: 26.3,
      humidity: 65.0,
    },
    fenceStatus: {
      integrity: "intact",
      powerStatus: "normal",
    },
    detection: {
      intrusionDetected: false,
      contactDetected: false,
      temperingDetected: false,
      cutDetected: false,
      shortCircuit: false,
    },
  },
  {
    deviceId: "FENCE002",
    timeStamp: "2025-06-09T07:45:00",
    location: {
      fenceSection: "East Fence",
      coordinates: { lat: -15.4175, lng: 28.282 },
      sectorId: "SEC002",
    },
    sensors: {
      vibrationLevel: 1.2,
      voltage: 11.8,
      current: 0.6,
      resistence: 29.0,
      temperature: 27.0,
      humidity: 60.0,
    },
    fenceStatus: {
      integrity: "intact",
      powerStatus: "normal",
    },
    detection: {
      intrusionDetected: true,
      contactDetected: true,
      temperingDetected: false,
      cutDetected: false,
      shortCircuit: false,
    },
  },
  {
    deviceId: "FENCE003",
    timeStamp: "2025-06-09T06:15:00",
    location: {
      fenceSection: "South Gate",
      coordinates: { lat: -15.419, lng: 28.2845 },
      sectorId: "SEC003",
    },
    sensors: {
      vibrationLevel: 0.0,
      voltage: 12.0,
      current: 0.5,
      resistence: 28.5,
      temperature: 25.0,
      humidity: 68.0,
    },
    fenceStatus: {
      integrity: "intact",
      powerStatus: "normal",
    },
    detection: {
      intrusionDetected: false,
      contactDetected: false,
      temperingDetected: false,
      cutDetected: false,
      shortCircuit: false,
    },
  },
  {
    deviceId: "FENCE004",
    timeStamp: "2025-06-09T08:00:00",
    location: {
      fenceSection: "West Corner",
      coordinates: { lat: -15.4202, lng: 28.2861 },
      sectorId: "SEC004",
    },
    sensors: {
      vibrationLevel: 0.9,
      voltage: 10.5,
      current: 0.8,
      resistence: 27.0,
      temperature: 29.2,
      humidity: 72.0,
    },
    fenceStatus: {
      integrity: "damaged",
      powerStatus: "low",
    },
    detection: {
      intrusionDetected: true,
      contactDetected: true,
      temperingDetected: true,
      cutDetected: true,
      shortCircuit: true,
    },
  },
];

export const surveillance = [
  {
    deviceId: "CAM001",
    timeStamp: "2025-06-09T06:15:00",
    location: {
      cameraName: "Main Gate Cam",
      coordinates: { lat: -15.416, lng: 28.28 },
      viewingAngle: "90 degrees",
    },
    cameraStatus: {
      online: true,
      recording: true,
      motionDetection: true,
      audioRecording: false,
    },
    imageSnapShotUrl:
      "https://res.cloudinary.com/demo/image/upload/v1234567890/main_gate_snapshot.jpg",
    videoUrl:
      "https://res.cloudinary.com/demo/video/upload/v1234567890/main_gate_footage.mp4",
  },
  {
    deviceId: "CAM002",
    timeStamp: "2025-06-09T07:00:00",
    location: {
      cameraName: "Storage Area Cam",
      coordinates: { lat: -15.417, lng: 28.281 },
      viewingAngle: "120 degrees",
    },
    cameraStatus: {
      online: true,
      recording: false,
      motionDetection: true,
      audioRecording: true,
    },
    imageSnapShotUrl:
      "https://res.cloudinary.com/demo/image/upload/v1234567890/storage_snapshot.jpg",
    videoUrl:
      "https://res.cloudinary.com/demo/video/upload/v1234567890/storage_feed.mp4",
  },
  {
    deviceId: "CAM003",
    timeStamp: "2025-06-09T08:10:00",
    location: {
      cameraName: "Irrigation Zone Cam",
      coordinates: { lat: -15.418, lng: 28.282 },
      viewingAngle: "60 degrees",
    },
    cameraStatus: {
      online: false,
      recording: false,
      motionDetection: false,
      audioRecording: false,
    },
    imageSnapShotUrl:
      "https://res.cloudinary.com/demo/image/upload/v1234567890/irrigation_snapshot.jpg",
    videoUrl:
      "https://res.cloudinary.com/demo/video/upload/v1234567890/irrigation_clip.mp4",
  },
  {
    deviceId: "CAM004",
    timeStamp: "2025-06-09T09:30:00",
    location: {
      cameraName: "Machinery Shed Cam",
      coordinates: { lat: -15.419, lng: 28.283 },
      viewingAngle: "75 degrees",
    },
    cameraStatus: {
      online: true,
      recording: true,
      motionDetection: true,
      audioRecording: true,
    },
    imageSnapShotUrl:
      "https://res.cloudinary.com/demo/image/upload/v1234567890/machinery_snapshot.jpg",
    videoUrl:
      "https://res.cloudinary.com/demo/video/upload/v1234567890/machinery_security.mp4",
  },
];

export const irrigation = [
  {
    deviceId: "IRR001",
    timeStamp: "2025-06-09T06:00:00",
    location: { zone: "Zone A" },
    sensors: {
      soilMoisture: 28.5,
      soilTemperature: 23.4,
      temparature: 30.2,
      humidity: 65.0,
    },
    systemStatus: {
      valveStatus: "open",
      waterFlowRate: 12.5,
      pumpStatus: "running",
      irriagationMode: "auto",
      tankLevel: 75.5,
      operatingHours: 3.2,
    },
  },
  {
    deviceId: "IRR002",
    timeStamp: "2025-06-09T07:15:00",
    location: { zone: "Zone B" },
    sensors: {
      soilMoisture: 18.2,
      soilTemperature: 22.1,
      temparature: 29.0,
      humidity: 70.0,
    },
    systemStatus: {
      valveStatus: "closed",
      waterFlowRate: 0,
      pumpStatus: "off",
      irriagationMode: "manual",
      tankLevel: 60.0,
      operatingHours: 1.1,
    },
  },
  {
    deviceId: "IRR003",
    timeStamp: "2025-06-09T08:30:00",
    location: { zone: "Zone C" },
    sensors: {
      soilMoisture: 35.0,
      soilTemperature: 24.0,
      temparature: 31.5,
      humidity: 62.3,
    },
    systemStatus: {
      valveStatus: "open",
      waterFlowRate: 15.3,
      pumpStatus: "running",
      irriagationMode: "auto",
      tankLevel: 82.7,
      operatingHours: 2.4,
    },
  },
  {
    deviceId: "IRR004",
    timeStamp: "2025-06-09T09:45:00",
    location: { zone: "Zone D" },
    sensors: {
      soilMoisture: 21.0,
      soilTemperature: 21.9,
      temparature: 28.0,
      humidity: 68.1,
    },
    systemStatus: {
      valveStatus: "closed",
      waterFlowRate: 0,
      pumpStatus: "off",
      irriagationMode: "manual",
      tankLevel: 55.2,
      operatingHours: 0.5,
    },
  },
];

export const alerts = [
  {
    type: "low moisture",
    severity: "medium",
    message:
      "Soil moisture in Zone A dropped below threshold (28%). Check irrigation system.",
  },
  {
    type: "equipment out of zone",
    severity: "high",
    message:
      "Tractor T-009 has exited the permitted area. GPS shows it's outside the main geofence.",
  },
  {
    type: "fence intrusion",
    severity: "critical",
    message:
      "Intrusion detected in Fence Sector C at 02:30 AM. Check surveillance feed and dispatch security.",
  },
  {
    type: "irrigation tank low",
    severity: "low",
    message:
      "Water tank level is below 20%. Consider scheduling a refill soon.",
  },
];

// export default {
//   employees,
//   equipment,
//   smartFence,
//   surveillance,
//   irrigation,
//   alerts,
// };
