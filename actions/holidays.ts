'use server'
import { Holiday } from "@/types/holidays";

export async function fetchHolidays(year: string | null): Promise<Holiday[]> {
  const response = await fetch(`https://canada-holidays.ca/api/v1/holidays?year=${year || new Date().getFullYear()}`);
  const data = await response.json();
  return data.holidays;
}
