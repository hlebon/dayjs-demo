import { useState } from 'react';
import dayjs from '../lib/dayjs';

export default function DateManipulation() {
  const [baseDate, setBaseDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm'));
  const date = dayjs(baseDate);

  const manipulations = [
    { label: 'Current Date & Time', value: date.format('dddd, MMMM D, YYYY [at] h:mm:ss A') },
    { label: '+7 days', value: date.add(7, 'day').format('dddd, MMMM D, YYYY [at] h:mm:ss A') },
    { label: '+3 months', value: date.add(3, 'month').format('dddd, MMMM D, YYYY [at] h:mm:ss A') },
    { label: '+1 year', value: date.add(1, 'year').format('dddd, MMMM D, YYYY [at] h:mm:ss A') },
    { label: '-5 days', value: date.subtract(5, 'day').format('dddd, MMMM D, YYYY [at] h:mm:ss A') },
    { label: '-2 months', value: date.subtract(2, 'month').format('dddd, MMMM D, YYYY [at] h:mm:ss A') },
    { label: '+5 hours', value: date.add(5, 'hour').format('MM/DD/YYYY h:mm:ss A') },
    { label: '-3 hours', value: date.subtract(3, 'hour').format('MM/DD/YYYY h:mm:ss A') },
    { label: '+30 minutes', value: date.add(30, 'minute').format('MM/DD/YYYY h:mm:ss A') },
    { label: '-15 minutes', value: date.subtract(15, 'minute').format('MM/DD/YYYY h:mm:ss A') },
    { label: '+45 seconds', value: date.add(45, 'second').format('MM/DD/YYYY h:mm:ss A') },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Date Manipulation</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Base Date & Time:
        </label>
        <input
          type="datetime-local"
          value={baseDate}
          onChange={(e) => setBaseDate(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-500 mt-1">
          Base: {date.format('dddd, MMMM D, YYYY [at] h:mm:ss A')}
        </p>
      </div>

      <div className="space-y-2">
        {manipulations.map((manip) => (
          <div key={manip.label} className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-medium text-gray-700">{manip.label}:</span>
            <span className="text-gray-900">{manip.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
