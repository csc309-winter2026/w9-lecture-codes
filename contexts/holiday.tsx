'use client'
import { Holiday } from "@/types/holidays";
import React, { createContext, useState } from "react";

interface HolidaysContextType {
  holidays: Holiday[];
  setHolidays: (holidays: Holiday[]) => void;
}

export const HolidaysContext = createContext<HolidaysContextType>({
  holidays: [],
  setHolidays: () => {},
});

export const HolidaysProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [holidays, setHolidays] = useState<Holiday[]>([]);

  return (
    <HolidaysContext.Provider value={{ holidays, setHolidays }}>
      {children}
    </HolidaysContext.Provider>
  );
}