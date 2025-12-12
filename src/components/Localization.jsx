import { useState } from 'react';
import dayjs from '../lib/dayjs';

const locales = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
];

export default function Localization() {
  const [selectedLocale, setSelectedLocale] = useState('en');
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DDTHH:mm'));

  const date = dayjs(selectedDate).locale(selectedLocale);

  const formats = [
    {
      label: 'Full Date (Spanish format)',
      format: 'dddd, D [de] MMMM [de] YYYY',
      en: 'dddd, MMMM D, YYYY',
      description: 'Example: "miércoles, 25 de diciembre de 2025"',
    },
    {
      label: 'Full Date & Time',
      format: 'dddd, D [de] MMMM [de] YYYY [a las] h:mm:ss A',
      en: 'dddd, MMMM D, YYYY [at] h:mm:ss A',
    },
    {
      label: 'Short Date',
      format: 'DD/MM/YYYY',
    },
    {
      label: 'Short Date & Time',
      format: 'DD/MM/YYYY HH:mm:ss',
    },
    {
      label: 'Month & Year',
      format: 'MMMM YYYY',
    },
    {
      label: 'Time',
      format: 'h:mm:ss A',
    },
    {
      label: '24-hour Time',
      format: 'HH:mm:ss',
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Localization (i18n)</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Locale:
          </label>
          <select
            value={selectedLocale}
            onChange={(e) => setSelectedLocale(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {locales.map((locale) => (
              <option key={locale.code} value={locale.code}>
                {locale.name}
              </option>
            ))}
          </select>
        </div>
        <div>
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
            {date.format('dddd, MMMM D, YYYY [at] h:mm:ss A')}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {formats.map((fmt) => {
          const formatStr = selectedLocale === 'en' && fmt.en ? fmt.en : fmt.format;
          return (
            <div key={fmt.label} className="p-3 bg-gray-50 rounded">
              <div className="flex justify-between items-center mb-1">
                <span className="font-medium text-gray-700">{fmt.label}:</span>
                <span className="text-gray-900 font-semibold">{date.format(formatStr)}</span>
              </div>
              {fmt.description && (
                <p className="text-xs text-gray-500 mt-1">{fmt.description}</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded border border-blue-200">
        <p className="text-sm text-blue-800">
          <strong>Current Locale:</strong> {locales.find(l => l.code === selectedLocale)?.name}
        </p>
      </div>
    </div>
  );
}
