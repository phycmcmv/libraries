# Business Financial Dashboard

A comprehensive financial tracking dashboard for monitoring business revenue, margins, expenses, and profitability metrics.

## Features

### Financial Metrics Tracked
- **Revenue** - Total business revenue
- **Gross Margin** - Gross profit margin percentage
- **R&D Spend** - Research & Development expenses
- **SG&A Spend** - Selling, General & Administrative expenses
- **Operating Income** - Calculated automatically (Gross Profit - R&D - SG&A)
- **Net Income** - Calculated automatically (Operating Income - estimated taxes)

### Dashboard Capabilities
- Interactive charts with Chart.js visualization
- Date range filtering
- Multiple metric views (all metrics, or individual metric focus)
- Summary statistics cards with key metrics
- CSV export functionality
- Local storage persistence
- Responsive design for mobile and desktop
- Sample data generation for testing

## Getting Started

### Installation
1. Open `earnings-dashboard.html` in any modern web browser
2. No server or installation required - runs entirely in the browser

### Quick Start
1. The dashboard initializes with 12 months of sample data
2. Add new financial entries using the form
3. Filter data by date range
4. Export data to CSV for further analysis

## Usage

### Adding Financial Entries
1. Scroll to "Add Financial Entry" section
2. Fill in the required fields:
   - Period Date (e.g., end of month)
   - Revenue (in dollars)
   - Gross Margin (percentage)
   - R&D Spend (in dollars)
   - SG&A Spend (in dollars)
   - Notes (optional)
3. Click "Add Entry"

The dashboard automatically calculates:
- Gross Profit = Revenue × (Gross Margin / 100)
- Operating Income = Gross Profit - R&D Spend - SG&A Spend
- Net Income = Operating Income × 0.85 (assuming 15% tax rate)

### Filtering Data
- **Start Date**: Set the beginning of the date range
- **End Date**: Set the end of the date range
- **View Metric**: Choose which metrics to display in the chart
  - All Metrics (default)
  - Revenue only
  - Gross Margin only
  - Expenses (R&D + SG&A)
  - Operating Income only
  - Net Income only
- Click "Apply Filters" to update the dashboard
- Click "Reset" to clear all filters

### Exporting Data
1. Apply any filters you want
2. Click "Export CSV" button
3. A CSV file will be downloaded with:
   - All visible entries based on current filters
   - All calculated metrics
   - Filename format: `financial-data-YYYY-MM-DD.csv`

### Understanding the Charts
- **Line charts** show trends over time
- **Multiple datasets** can be toggled on/off by clicking legend items
- **Hover** over data points to see exact values
- **Responsive** - adjusts to screen size

## Data Storage

All financial data is stored in your browser's localStorage, which means:
- Data persists between browser sessions
- Data is only accessible on this device/browser
- Clearing browser data will delete your financial entries
- For backup, use the CSV export feature regularly

## File Structure

```
earnings-dashboard.html  - Main HTML structure
earnings-dashboard.css   - Styling and responsive design
earnings-dashboard.js    - JavaScript logic and calculations
```

## Technical Details

### Technologies Used
- HTML5
- CSS3 (Grid, Flexbox, Gradients)
- JavaScript (ES6+)
- Chart.js 4.4.0 (via CDN)
- LocalStorage API

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with JavaScript enabled

### Calculations
```javascript
Gross Profit = Revenue × (Gross Margin % / 100)
Operating Income = Gross Profit - R&D Spend - SG&A Spend
Net Income = Operating Income × 0.85  // 15% tax assumption
```

## Customization

### Changing Tax Rate
Edit the `calculateMetrics` function in `earnings-dashboard.js`:
```javascript
const netIncome = operatingIncome * 0.85; // Change 0.85 to your desired rate
```

### Modifying Colors
Edit the gradient colors in `earnings-dashboard.css`:
```css
.summary-card.revenue {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adding Chart Types
The dashboard uses Chart.js. To change chart type, edit the `initializeChart` function in `earnings-dashboard.js` and change `type: 'line'` to `'bar'`, `'area'`, etc.

## Tips
- Enter data consistently (e.g., always at month-end) for better trends
- Use the Notes field to document important business events
- Export data regularly as backup
- Negative operating or net income will display in red
- Click on legend items to show/hide specific metrics in charts

## Support
For issues or questions, refer to the main project repository.
