import { useState } from 'react';
import DateFormatting from './components/DateFormatting';
import DateManipulation from './components/DateManipulation';
import DateComparison from './components/DateComparison';
import Localization from './components/Localization';
import BackendInteraction from './components/BackendInteraction';
import DurationCalculation from './components/DurationCalculation';
import Timezone from './components/Timezone';

const sections = [
  { id: 'formatting', name: 'Date Formatting', component: DateFormatting },
  { id: 'manipulation', name: 'Date Manipulation', component: DateManipulation },
  { id: 'comparison', name: 'Comparison & Validation', component: DateComparison },
  { id: 'localization', name: 'Localization (i18n)', component: Localization },
  { id: 'backend', name: 'Backend Interaction', component: BackendInteraction },
  { id: 'duration', name: 'Duration Calculation', component: DurationCalculation },
  { id: 'timezone', name: 'Timezone Handling', component: Timezone },
];

function App() {
  const [activeSection, setActiveSection] = useState('formatting');

  const ActiveComponent = sections.find(s => s.id === activeSection)?.component || DateFormatting;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📅 Day.js Demo
          </h1>
          <p className="text-gray-600">
            Interactive examples of Day.js functionality
          </p>
        </header>

        {/* Navigation */}
        <nav className="mb-6">
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {section.name}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Active Section */}
        <div className="max-w-4xl mx-auto">
          <ActiveComponent />
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-gray-600 text-sm">
          <p>
            Built with React, Vite, Tailwind CSS, and Day.js
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
