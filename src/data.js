export const AXIS_PRESETS = [
  {
    id: 'price-quality',
    label: 'Price vs. Quality',
    xAxis: { low: 'Low Price', high: 'High Price' },
    yAxis: { low: 'Low Quality', high: 'High Quality' },
  },
  {
    id: 'traditional-innovative',
    label: 'Traditional vs. Innovative',
    xAxis: { low: 'Traditional', high: 'Innovative' },
    yAxis: { low: 'Niche Appeal', high: 'Mass Appeal' },
  },
  {
    id: 'luxury-everyday',
    label: 'Luxury vs. Everyday',
    xAxis: { low: 'Everyday', high: 'Luxury' },
    yAxis: { low: 'Low Visibility', high: 'High Visibility' },
  },
  {
    id: 'healthy-indulgent',
    label: 'Healthy vs. Indulgent',
    xAxis: { low: 'Healthy', high: 'Indulgent' },
    yAxis: { low: 'Budget', high: 'Premium' },
  },
  {
    id: 'custom',
    label: 'Custom Axes...',
    xAxis: { low: '', high: '' },
    yAxis: { low: '', high: '' },
  },
]

export const DEFAULT_BRANDS = [
  { id: 'nike', name: 'Nike', color: '#111' },
  { id: 'walmart', name: 'Walmart', color: '#0071CE' },
  { id: 'apple', name: 'Apple', color: '#555' },
  { id: 'target', name: 'Target', color: '#CC0000' },
  { id: 'gucci', name: 'Gucci', color: '#1A1A1A' },
  { id: 'dollar-general', name: 'Dollar General', color: '#FDB913' },
  { id: 'samsung', name: 'Samsung', color: '#1428A0' },
  { id: 'trader-joes', name: "Trader Joe's", color: '#C3172F' },
  { id: 'starbucks', name: 'Starbucks', color: '#006241' },
  { id: 'mcdonald', name: "McDonald's", color: '#FFC72C' },
]

// Suggested answer positions for "Price vs Quality" preset (x, y as % of map area)
// These are reasonable placements — instructors can adjust
export const ANSWER_KEYS = {
  'price-quality': {
    nike: { x: 62, y: 70 },
    walmart: { x: 25, y: 30 },
    apple: { x: 78, y: 88 },
    target: { x: 40, y: 55 },
    gucci: { x: 90, y: 82 },
    'dollar-general': { x: 10, y: 15 },
    samsung: { x: 60, y: 72 },
    'trader-joes': { x: 35, y: 75 },
    starbucks: { x: 65, y: 60 },
    mcdonald: { x: 28, y: 28 },
  },
  'traditional-innovative': {
    nike: { x: 65, y: 80 },
    walmart: { x: 35, y: 85 },
    apple: { x: 88, y: 75 },
    target: { x: 45, y: 75 },
    gucci: { x: 30, y: 45 },
    'dollar-general': { x: 25, y: 60 },
    samsung: { x: 75, y: 70 },
    'trader-joes': { x: 40, y: 50 },
    starbucks: { x: 50, y: 80 },
    mcdonald: { x: 35, y: 90 },
  },
  'luxury-everyday': {
    nike: { x: 60, y: 80 },
    walmart: { x: 15, y: 70 },
    apple: { x: 80, y: 85 },
    target: { x: 30, y: 65 },
    gucci: { x: 92, y: 75 },
    'dollar-general': { x: 8, y: 40 },
    samsung: { x: 55, y: 70 },
    'trader-joes': { x: 25, y: 45 },
    starbucks: { x: 55, y: 80 },
    mcdonald: { x: 20, y: 90 },
  },
  'healthy-indulgent': {
    nike: { x: 30, y: 65 },
    walmart: { x: 55, y: 25 },
    apple: { x: 40, y: 85 },
    target: { x: 50, y: 45 },
    gucci: { x: 45, y: 92 },
    'dollar-general': { x: 60, y: 12 },
    samsung: { x: 42, y: 60 },
    'trader-joes': { x: 15, y: 60 },
    starbucks: { x: 65, y: 65 },
    mcdonald: { x: 85, y: 20 },
  },
}
