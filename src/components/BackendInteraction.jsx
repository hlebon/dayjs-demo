import { useState } from 'react';
import dayjs from '../lib/dayjs';

export default function BackendInteraction() {
  const [localDate, setLocalDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm'));
  const [backendDateString, setBackendDateString] = useState('2025-05-15T09:30:00.000Z');

  const localDateTime = dayjs(localDate);
  const backendDate = dayjs(backendDateString);

  const handleSendToBackend = () => {
    const isoString = localDateTime.toISOString();
    alert(`Sending to Backend:\n${isoString}\n\n(Copied to clipboard)`);
    navigator.clipboard.writeText(isoString);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Backend Interaction</h2>
      
      {/* FE -> BE Section */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Frontend → Backend (FE → BE)</h3>
        <p className="text-sm text-gray-600 mb-4">
          Always send dates in ISO 8601 UTC format for standardization.
        </p>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Local Date & Time:
          </label>
          <input
            type="datetime-local"
            value={localDate}
            onChange={(e) => setLocalDate(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-medium text-gray-700">Local Time:</span>
            <span className="text-gray-900 font-mono text-sm">{localDateTime.format()}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-green-50 rounded border border-green-200">
            <span className="font-medium text-gray-700">ISO UTC (for Backend):</span>
            <span className="text-green-800 font-mono text-sm">{localDateTime.toISOString()}</span>
          </div>
        </div>

        <button
          onClick={handleSendToBackend}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Copy ISO String to Clipboard
        </button>
      </div>

      {/* BE -> FE Section */}
      <div>
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Backend → Frontend (BE → FE)</h3>
        <p className="text-sm text-gray-600 mb-4">
          Parse ISO UTC string and display in user's local timezone.
        </p>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Backend Date (ISO UTC):
          </label>
          <input
            type="text"
            value={backendDateString}
            onChange={(e) => setBackendDateString(e.target.value)}
            placeholder="2025-05-15T09:30:00.000Z"
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-medium text-gray-700">Received UTC:</span>
            <span className="text-gray-900 font-mono text-sm">{backendDateString}</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded border border-purple-200">
            <span className="font-medium text-gray-700">Displayed (Local Time):</span>
            <span className="text-purple-800 font-mono text-sm">
              {backendDate.isValid() 
                ? backendDate.format('MM/DD/YYYY h:mm A')
                : 'Invalid Date'}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-medium text-gray-700">User-friendly Format:</span>
            <span className="text-gray-900">
              {backendDate.isValid() 
                ? backendDate.format('dddd, MMMM D, YYYY [at] h:mm A')
                : 'Invalid Date'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
