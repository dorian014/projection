# Dynamic Video Posting Growth Calculator

A web-based tool for projecting video posting growth across Instagram and X (Twitter) platforms based on customizable growth parameters.

## Features

- **Customizable Growth Parameters**: Set daily account creation and video posting rates for both platforms
- **Interactive Projection**: Calculate projections for up to 365 days
- **Visual Dashboard**:
  - Summary cards showing total cumulative videos
  - Day-by-day breakdown table
  - Interactive growth chart with multiple datasets
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## How to Use

1. Open `index.html` in your browser or serve it using a local server
2. Configure your projection parameters:
   - New Instagram Accounts per Day
   - Videos per Instagram Account
   - New X Accounts per Day
   - Videos per X Account
   - Total Number of Days to Project
3. Click "Calculate Projection" to see the results
4. View the summary, detailed table, and growth visualization

## Calculation Logic

The projection uses a linear growth model:

### For any given day d:
- **Total IG Accounts** = A_ig × d
- **Daily IG Videos** = Total IG Accounts × V_ig
- **Total X Accounts** = A_x × d
- **Daily X Videos** = Total X Accounts × V_x

### Cumulative totals:
- **Cumulative IG Videos** = (A_ig × V_ig × d × (d+1)) / 2
- **Cumulative X Videos** = (A_x × V_x × d × (d+1)) / 2

## Technologies Used

- HTML5
- CSS3 (with responsive design)
- Vanilla JavaScript
- Chart.js for data visualization

## Files

- `index.html` - Main HTML structure
- `style.css` - Modern styling with gradient design
- `script.js` - Calculation logic and chart rendering

## Local Development

To run locally:
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js
npx http-server

# Then navigate to http://localhost:8000
```

## License

MIT