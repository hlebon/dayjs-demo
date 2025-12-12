import { useState } from 'react';
import dayjs from '../lib/dayjs';

export default function DateFormatting() {
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm'));
  const date = dayjs(selectedDate);

  const formats = [
    { label: 'ISO Format', value: date.format('YYYY-MM-DD HH:mm:ss') },
    { label: 'User-friendly', value: date.format('dddd, MMMM D, YYYY') },
    { label: 'Short Date', value: date.format('MM/DD/YYYY') },
    { label: 'Time Only', value: date.format('h:mm:ss A') },
    { label: 'Date & Time', value: date.format('MM/DD/YYYY h:mm:ss A') },
    { label: '24-hour Format', value: date.format('HH:mm:ss') },
    { label: 'Relative', value: date.fromNow() },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Date Formatting</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Date & Time:
        </label>
        <input
          type="datetime-local"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          Current: {date.format('dddd, MMMM D, YYYY [at] h:mm:ss A')}
        </p>
      </div>

      <div className="space-y-2">
        {formats.map((format) => (
          <div key={format.label} className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-medium text-gray-700">{format.label}:</span>
            <span className="text-gray-900 font-mono">{format.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
