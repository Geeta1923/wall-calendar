export const MONTH_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80',
    alt: 'Winter snow landscape',
    palette: { primary: '#2c4a7c', accent: '#6a9fd8', bg: '#e8f0fa' },
  },
  {
    url: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=800&q=80',
    alt: 'Spring cherry blossoms',
    palette: { primary: '#8b3a7a', accent: '#e991d0', bg: '#fdf0f8' },
  },
  {
    url: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80',
    alt: 'Spring flowers',
    palette: { primary: '#3a7a4a', accent: '#7bd48c', bg: '#f0fdf4' },
  },
  {
    url: 'https://images.unsplash.com/photo-1523906921802-b5d2d899e93b?w=800&q=80',
    alt: 'Spring nature',
    palette: { primary: '#5a6e3a', accent: '#a8c56a', bg: '#f5f9ed' },
  },
  {
    url: 'https://images.unsplash.com/photo-1498429152472-9a433d9abdd0?w=800&q=80',
    alt: 'Summer beach',
    palette: { primary: '#1a6a9a', accent: '#4ab8e8', bg: '#eaf7fd' },
  },
  {
    url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
    alt: 'Summer mountains',
    palette: { primary: '#2a7a5a', accent: '#5ac89a', bg: '#eafaf3' },
  },
  {
    url: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80',
    alt: 'Late summer fields',
    palette: { primary: '#8a6a1a', accent: '#e8b84a', bg: '#fdf8e8' },
  },
  {
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    alt: 'August warmth',
    palette: { primary: '#8a4a1a', accent: '#e8884a', bg: '#fdf3e8' },
  },
  {
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    alt: 'Autumn leaves',
    palette: { primary: '#8a3a1a', accent: '#e06030', bg: '#fdf0ea' },
  },
  {
    url: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=800&q=80',
    alt: 'October autumn fog',
    palette: { primary: '#6a4a2a', accent: '#c08050', bg: '#faf0e8' },
  },
  {
    url: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80',
    alt: 'November mist',
    palette: { primary: '#4a5a6a', accent: '#8aabca', bg: '#eef4fa' },
  },
  {
    url: 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80',
    alt: 'December winter',
    palette: { primary: '#2a4a7a', accent: '#6a9adb', bg: '#eaf0fc' },
  },
];

export const HOLIDAYS_2025 = {
  '2025-01-01': "New Year's Day",
  '2025-01-15': 'Martin Luther King Jr. Day',
  '2025-02-17': "Presidents' Day",
  '2025-04-18': 'Good Friday',
  '2025-04-20': 'Easter Sunday',
  '2025-05-26': 'Memorial Day',
  '2025-06-19': 'Juneteenth',
  '2025-07-04': 'Independence Day',
  '2025-09-01': 'Labor Day',
  '2025-10-13': 'Columbus Day',
  '2025-11-11': "Veterans' Day",
  '2025-11-27': 'Thanksgiving Day',
  '2025-12-25': 'Christmas Day',
};

export const HOLIDAYS_2026 = {
  '2026-01-01': "New Year's Day",
  '2026-01-19': 'Martin Luther King Jr. Day',
  '2026-02-16': "Presidents' Day",
  '2026-04-03': 'Good Friday',
  '2026-04-05': 'Easter Sunday',
  '2026-05-25': 'Memorial Day',
  '2026-06-19': 'Juneteenth',
  '2026-07-04': 'Independence Day',
  '2026-09-07': 'Labor Day',
  '2026-10-12': 'Columbus Day',
  '2026-11-11': "Veterans' Day",
  '2026-11-26': 'Thanksgiving Day',
  '2026-12-25': 'Christmas Day',
};

export function getHoliday(date) {
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  return HOLIDAYS_2025[key] || HOLIDAYS_2026[key] || null;
}
