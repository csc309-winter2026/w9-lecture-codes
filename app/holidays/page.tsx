'use client'
import { fetchHolidays } from "@/actions/holidays";
import { HolidaysContext } from "@/contexts/holiday";
import { useSearchParams } from "next/navigation";
import { useContext, useEffect } from "react";

export default function Holidays() {
  const { holidays, setHolidays } = useContext(HolidaysContext);
  const searchParams = useSearchParams()

  useEffect(() => {
    fetchHolidays(searchParams.get("year")).then(setHolidays);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Canadian Holidays</h1>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
        <thead className="bg-indigo-600 text-white">
          <tr>
          <th className="px-6 py-4 text-left font-semibold">Date</th>
          <th className="px-6 py-4 text-left font-semibold">Name (English)</th>
          <th className="px-6 py-4 text-left font-semibold">Name (French)</th>
          <th className="px-6 py-4 text-left font-semibold">Federal</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {holidays.map(holiday => (
          <tr key={holiday.id} className="hover:bg-indigo-50 transition-colors">
            <td className="px-6 py-4 text-gray-700">{holiday.date}</td>
            <td className="px-6 py-4 text-gray-700 font-medium">{holiday.nameEn}</td>
            <td className="px-6 py-4 text-gray-700">{holiday.nameFr}</td>
            <td className="px-6 py-4 text-gray-700">
            {holiday.federal ? (
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">Federal</span>
            ) : (
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">{holiday.provinces.map(p => p.id).join(", ")}</span>
            )}
            </td>
          </tr>
          ))}
        </tbody>
        </table>
      </div>
      </div>
    </div>
  );
}