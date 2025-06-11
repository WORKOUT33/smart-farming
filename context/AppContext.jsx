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
  const value = {
    employees,
    equipment,
    smartFence,
    surveillance,
    irrigation,
    alerts,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppProvider;
