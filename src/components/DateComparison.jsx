import { useState } from 'react';
import dayjs from '../lib/dayjs';

export default function DateComparison() {
  const today = dayjs();
  const [startDate, setStartDate] = useState(dayjs('2025-11-01T00:00:00').format('YYYY-MM-DDTHH:mm'));
  const [endDate, setEndDate] = useState(dayjs('2025-12-31T23:59:59').format('YYYY-MM-DDTHH:mm'));
  const [testDate, setTestDate] = useState(today.format('YYYY-MM-DDTHH:mm'));

  const start = dayjs(startDate);
  const end = dayjs(endDate);
  const test = dayjs(testDate);

  const comparisons = [
    {
      label: 'Is test date/time after now?',
      value: test.isAfter(today) ? '✅ Yes' : '❌ No',
    },
    {
      label: 'Is test date/time before now?',
      value: test.isBefore(today) ? '✅ Yes' : '❌ No',
    },
    {
      label: 'Is test date same day as today?',
      value: test.isSame(today, 'day') ? '✅ Yes' : '❌ No',
    },
    {
      label: 'Is test date/time same as now?',
      value: test.isSame(today) ? '✅ Yes' : '❌ No',
    },
    {
      label: `Is test date/time between ${start.format('MM/DD HH:mm')} and ${end.format('MM/DD HH:mm')}?`,
      value: test.isBetween(start, end) ? '✅ Yes' : '❌ No',
    },
    {
      label: 'Is test date/time valid?',
      value: test.isValid() ? '✅ Valid' : '❌ Invalid',
    },
  ];

  // Test invalid date
  const invalidDate = dayjs('2025-02-30');
  const invalidCheck = {
    label: 'Is Feb 30, 2025 valid?',
    value: invalidDate.isValid() ? '✅ Valid' : '❌ Invalid',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Date Comparison & Validation</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date & Time:
          </label>
          <input
            type="datetime-local"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">{start.format('MM/DD/YYYY h:mm A')}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Date & Time:
          </label>
          <input
            type="datetime-local"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">{end.format('MM/DD/YYYY h:mm A')}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Test Date & Time:
          </label>
          <input
            type="datetime-local"
            value={testDate}
            onChange={(e) => setTestDate(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">{test.format('MM/DD/YYYY h:mm A')}</p>
        </div>
      </div>

      <div className="mb-4 p-3 bg-gray-50 rounded border border-gray-200">
        <p className="text-sm text-gray-700">
          <strong>Current Time:</strong> {today.format('dddd, MMMM D, YYYY [at] h:mm:ss A')}
        </p>
      </div>

      <div className="space-y-2">
        {comparisons.map((comp) => (
          <div key={comp.label} className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-medium text-gray-700">{comp.label}</span>
            <span className="text-gray-900 font-semibold">{comp.value}</span>
          </div>
        ))}
        <div className="flex justify-between items-center p-3 bg-red-50 rounded border border-red-200">
          <span className="font-medium text-gray-700">{invalidCheck.label}</span>
          <span className="text-red-700 font-semibold">{invalidCheck.value}</span>
        </div>
      </div>
    </div>
  );
}
