import dayjs from 'dayjs';
// Required plugins for advanced functionality
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import isBetween from 'dayjs/plugin/isBetween';
import duration from 'dayjs/plugin/duration';
import relativeTime from 'dayjs/plugin/relativeTime';

// Import locales
import 'dayjs/locale/es';
import 'dayjs/locale/fr';
import 'dayjs/locale/de';

// Extend dayjs with plugins
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(isBetween);
dayjs.extend(duration);
dayjs.extend(relativeTime);

export default dayjs;
