import { useState } from 'react';
import dayjs from '../lib/dayjs';

const timezones = [
  { value: 'America/New_York', label: 'America/New_York (EST/EDT)' },
  { value: 'America/Los_Angeles', label: 'America/Los_Angeles (PST/PDT)' },
  { value: 'America/Chicago', label: 'America/Chicago (CST/CDT)' },
  { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
  { value: 'Europe/Paris', label: 'Europe/Paris (CET/CEST)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (JST)' },
  { value: 'Asia/Shanghai', label: 'Asia/Shanghai (CST)' },
  { value: 'Australia/Sydney', label: 'Australia/Sydney (AEDT/AEST)' },
];

export default function Timezone() {
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm'));
  const [selectedTimezone, setSelectedTimezone] = useState('America/New_York');
  const [localTimezone] = useState(Intl.DateTimeFormat().resolvedOptions().timeZone);

  const localDate = dayjs(selectedDate);
  const utcDate = dayjs.utc(selectedDate);
  const tzDate = dayjs.tz(selectedDate, selectedTimezone);

  const timezoneInfo = [
    {
      label: 'Local Timezone',
      value: localTimezone,
      date: localDate.format('YYYY-MM-DD HH:mm:ss'),
      formatted: localDate.format('dddd, MMMM D, YYYY [at] h:mm A'),
    },
    {
      label: 'UTC',
      value: 'UTC',
      date: utcDate.format('YYYY-MM-DD HH:mm:ss'),
      formatted: utcDate.format('dddd, MMMM D, YYYY [at] h:mm A [UTC]'),
    },
    {
      label: 'Selected Timezone',
      value: selectedTimezone,
      date: tzDate.format('YYYY-MM-DD HH:mm:ss'),
      formatted: tzDate.format('dddd, MMMM D, YYYY [at] h:mm A'),
    },
  ];

  const conversions = [
    {
      label: 'Local → UTC',
      from: localDate.format('YYYY-MM-DD HH:mm:ss'),
      to: localDate.utc().format('YYYY-MM-DD HH:mm:ss [UTC]'),
    },
    {
      label: 'UTC → Selected Timezone',
      from: utcDate.format('YYYY-MM-DD HH:mm:ss [UTC]'),
      to: utcDate.tz(selectedTimezone).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      label: 'Selected Timezone → UTC',
      from: tzDate.format('YYYY-MM-DD HH:mm:ss'),
      to: tzDate.utc().format('YYYY-MM-DD HH:mm:ss [UTC]'),
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Timezone Handling</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date & Time:
          </label>
          <input
            type="datetime-local"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Timezone:
          </label>
          <select
            value={selectedTimezone}
            onChange={(e) => setSelectedTimezone(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {timezones.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Timezone Representations</h3>
        <div className="space-y-3">
          {timezoneInfo.map((info) => (
            <div key={info.label} className="p-4 bg-gray-50 rounded border border-gray-200">
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-gray-700">{info.label}:</span>
                <span className="text-sm text-gray-600 font-mono">{info.value}</span>
              </div>
              <div className="text-sm text-gray-600 mb-1">
                <span className="font-mono">{info.date}</span>
              </div>
              <div className="text-gray-900">{info.formatted}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Timezone Conversions</h3>
        <div className="space-y-3">
          {conversions.map((conv) => (
            <div key={conv.label} className="p-4 bg-blue-50 rounded border border-blue-200">
              <div className="font-semibold text-gray-700 mb-2">{conv.label}:</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-600">From:</span>
                  <div className="font-mono text-gray-900">{conv.from}</div>
                </div>
                <div>
                  <span className="text-gray-600">To:</span>
                  <div className="font-mono text-blue-800 font-semibold">{conv.to}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-yellow-50 rounded border border-yellow-200">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> Timezone support requires the <code className="bg-yellow-100 px-1 rounded">dayjs/plugin/timezone</code> and <code className="bg-yellow-100 px-1 rounded">dayjs/plugin/utc</code> plugins.
        </p>
      </div>
    </div>
  );
}
