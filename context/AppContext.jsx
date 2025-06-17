import { createContext } from "react";
import {
  employees,
  equipment,
  smartFence,
  surveillance,
  irrigation,
  alerts,
} from "../assets/assets";

export const AppContext = createContext();

const AppProvider = ({ children }) => {
  const getCameraById = (id) => {
    return surveillance.find((cam) => cam.deviceId === id);
  };
  const value = {
    employees,
    equipment,
    smartFence,
    surveillance,
    irrigation,
    alerts,
    getCameraById,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppProvider;
