import { useState } from 'react';
import { Container, Box, TextField, Button, CircularProgress } from '@mui/material';
import ChartCard from '../components/ChartCard';
import { Bar } from 'react-chartjs-2';
import { getExtraRunsForYear, getTopEconomical, getMatchesPlayedVsWon } from '../api';

function YearAnalysis() {
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [extraData, setExtraData] = useState(null);
  const [economyData, setEconomyData] = useState(null);
  const [playedWonData, setPlayedWonData] = useState(null);

  const loadForYear = async (selectedYear) => {
    if (!selectedYear) return;

    try {
      setLoading(true);
      const [extraRes, economyRes, playedRes] = await Promise.all([
      getExtraRunsForYear(selectedYear),
        getTopEconomical(selectedYear, 10),
        getMatchesPlayedVsWon(selectedYear),
      ]);

      setExtraData({
        labels: extraRes.data.map(item => item.team),
        datasets: [
          { label: 'Extra Runs Conceded', data: extraRes.data.map(item => item.extra_runs) },
        ],
      });

      setEconomyData({
        labels: economyRes.data.map(item => item.bowler),
        datasets: [
        { label: 'Economy', data: economyRes.data.map(item => item.economy) },
        ],
      });
        setPlayedWonData({
        labels: playedRes.data.map(item => item.team),
        datasets: [
        { label: 'Played', data: playedRes.data.map(item => item.played) },
        { label: 'Won', data: playedRes.data.map(item => item.won) },
        ],
      });
    } catch (error) {
      console.error('Error loading year data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3, alignItems: 'center' }}>
          <Box sx={{ flex: '1 1 200px', minWidth: 150 }}>
          <TextField
            label="Year (e.g., 2017-04-06)"
            value={year}
            onChange={e => setYear(e.target.value)}
            fullWidth
          />
        </Box>
        <Box sx={{ flex: '0 0 auto' }}>
        <Button variant="contained" onClick={() => loadForYear(parseInt(year, 10))}>
        Load
        </Button>
        </Box>
      </Box>

      {loading && (
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
          <CircularProgress />
        </Box>
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {extraData && (
      <ChartCard title={`Extra runs conceded per team - ${year}`}>
            <Bar data={extraData} options={{ indexAxis: 'y', responsive: true }} />
          </ChartCard>
        )}

        {economyData && (
        <ChartCard title={`Top economical bowlers - ${year}`}>
            <Bar data={economyData} options={{ responsive: true }} />
            </ChartCard>
        )}

        {playedWonData && (
          <ChartCard title={`Matches played vs matches won - ${year}`}>
          <Bar
              data={playedWonData}
              options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }}
            />
            </ChartCard>
        )}
        </Box>
    </Container>
  );
}
export default YearAnalysis;