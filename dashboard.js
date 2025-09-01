fetch('/dashboard-data')
  .then(res => res.json())
  .then(data => {
    const times = data.timestamps;

    // Attack Trends
    const timeTrace = {
      x: times,
      type: 'histogram',
      marker: { color: 'red' }
    };
    Plotly.newPlot('attacks_over_time', [timeTrace], { title: 'Attacks Over Time' });

    // IPs
    const ipData = {
      x: Object.keys(data.ip_counts),
      y: Object.values(data.ip_counts),
      type: 'bar'
    };
    Plotly.newPlot('ip_chart', [ipData], { title: 'Top Attacker IPs' });

    // Patterns
    const patternData = {
      x: Object.keys(data.pattern_counts),
      y: Object.values(data.pattern_counts),
      type: 'bar'
    };
    Plotly.newPlot('pattern_chart', [patternData], { title: 'Blocked Attack Patterns' });
  });
