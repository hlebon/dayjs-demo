import { useState } from 'react';
import dayjs from '../lib/dayjs';

export default function DurationCalculation() {
  const [date1, setDate1] = useState(dayjs('2025-12-01T00:00:00').format('YYYY-MM-DDTHH:mm'));
  const [date2, setDate2] = useState(dayjs('2025-12-25T00:00:00').format('YYYY-MM-DDTHH:mm'));

  const start = dayjs(date1);
  const end = dayjs(date2);
  const diffDuration = dayjs.duration(end.diff(start));

  const durationInfo = [
    { label: 'Milliseconds', value: diffDuration.asMilliseconds().toLocaleString() },
    { label: 'Seconds', value: diffDuration.asSeconds().toFixed(0) },
    { label: 'Minutes', value: diffDuration.asMinutes().toFixed(1) },
    { label: 'Hours', value: diffDuration.asHours().toFixed(2) },
    { label: 'Days', value: diffDuration.asDays().toFixed(3) },
    { label: 'Weeks', value: diffDuration.asWeeks().toFixed(4) },
    { label: 'Months (approx)', value: (diffDuration.asDays() / 30).toFixed(4) },
    { label: 'Years (approx)', value: (diffDuration.asDays() / 365).toFixed(4) },
  ];

  const humanized = [
    { label: 'Days', value: Math.floor(diffDuration.asDays()), color: 'blue' },
    { label: 'Hours', value: diffDuration.hours(), color: 'green' },
    { label: 'Minutes', value: diffDuration.minutes(), color: 'purple' },
    { label: 'Seconds', value: diffDuration.seconds(), color: 'orange' },
    { label: 'Milliseconds', value: diffDuration.milliseconds(), color: 'pink' },
  ];

  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-800',
    green: 'bg-green-50 border-green-200 text-green-800',
    purple: 'bg-purple-50 border-purple-200 text-purple-800',
    orange: 'bg-orange-50 border-orange-200 text-orange-800',
    pink: 'bg-pink-50 border-pink-200 text-pink-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Duration Calculation</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date & Time:
          </label>
          <input
            type="datetime-local"
            value={date1}
            onChange={(e) => setDate1(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            {start.format('dddd, MMMM D, YYYY [at] h:mm:ss A')}
          </p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Date & Time:
          </label>
          <input
            type="datetime-local"
            value={date2}
            onChange={(e) => setDate2(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            {end.format('dddd, MMMM D, YYYY [at] h:mm:ss A')}
          </p>
        </div>
      </div>

      <div className="mb-4 p-4 bg-blue-50 rounded border border-blue-200">
        <p className="text-sm text-blue-800 mb-1">
          <strong>Duration between:</strong>
        </p>
        <p className="text-sm text-blue-800 font-mono">
          {start.format('YYYY-MM-DD HH:mm:ss')} → {end.format('YYYY-MM-DD HH:mm:ss')}
        </p>
        <p className="text-xs text-blue-600 mt-1">
          {start.format('dddd, MMMM D, YYYY [at] h:mm:ss A')} and {end.format('dddd, MMMM D, YYYY [at] h:mm:ss A')}
        </p>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">Total Duration</h3>
        <div className="grid grid-cols-2 gap-2">
          {durationInfo.map((info) => (
            <div key={info.label} className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span className="font-medium text-gray-700 text-sm">{info.label}:</span>
              <span className="text-gray-900 font-semibold font-mono text-sm">{info.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-700">Humanized Breakdown</h3>
        <p className="text-xs text-gray-600 mb-2">
          Breakdown showing individual components (days, hours, minutes, seconds, milliseconds)
        </p>
        <div className="flex flex-wrap gap-2">
          {humanized.map((h) => (
            <div key={h.label} className={`px-3 py-2 rounded border ${colorClasses[h.color]}`}>
              <span className="text-sm font-medium">
                {h.value} {h.label}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 p-3 bg-gray-50 rounded border border-gray-200">
          <p className="text-sm text-gray-700">
            <strong>Formatted:</strong>{' '}
            {diffDuration.days() > 0 && `${diffDuration.days()}d `}
            {diffDuration.hours() > 0 && `${diffDuration.hours()}h `}
            {diffDuration.minutes() > 0 && `${diffDuration.minutes()}m `}
            {diffDuration.seconds() > 0 && `${diffDuration.seconds()}s `}
            {diffDuration.milliseconds() > 0 && `${diffDuration.milliseconds()}ms`}
            {diffDuration.asMilliseconds() === 0 && '0ms'}
          </p>
        </div>
      </div>
    </div>
  );
}
