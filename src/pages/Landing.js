import { useEffect, useState } from 'react';
import { Container, Box, CircularProgress } from '@mui/material';
import ChartCard from '../components/ChartCard';
import { Bar } from 'react-chartjs-2';
import { getMatchesPerYear, getTeamWinsByYear } from '../api';
import {Chart as ChartJS,CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend,} from 'chart.js';


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);


function Landing() {
  const [loading, setLoading] = useState(true);
  const [matchesData, setMatchesData] = useState(null);
  const [teamWinsData, setTeamWinsData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [matchesRes, winsRes] = await Promise.all([
        getMatchesPerYear(),
        getTeamWinsByYear(),
        ]);
        
        const matchesChart = {
          labels: matchesRes.data.map(item => item.season),
          datasets: [
            { label: 'Matches', data: matchesRes.data.map(item => item.matches) },
          ],
        };
        setMatchesData(matchesChart);
        const seasons = Array.from(new Set(winsRes.data.map(item => item.season))).sort((a, b) => a - b);
        const teams = Array.from(new Set(winsRes.data.map(item => item.team))).sort();
        const winsByTeam = {};

        
        teams.forEach(team => {
          winsByTeam[team] = seasons.map(() => 0);
        });

        winsRes.data.forEach(record => {
          const seasonIndex = seasons.indexOf(record.season);
          winsByTeam[record.team][seasonIndex] = record.wins;
        });

        const stackedDatasets = teams.map(team => ({
          label: team,
          data: winsByTeam[team],
        }));

        setTeamWinsData({ labels: seasons, datasets: stackedDatasets });

      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
          setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <Container sx={{ textAlign: 'center', mt: 6 }}>
      <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Box
          sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 2,
          justifyContent: 'center',
        }}
      >
        {matchesData && (
        <Box sx={{ flex: '1 1 500px', minWidth: 300 }}>
            <ChartCard title="Matches played per year">
              <Bar
                data={matchesData}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                }}
              />
        </ChartCard>
          </Box>
        )}

        {teamWinsData && (
          <Box sx={{ flex: '1 1 500px', minWidth: 300 }}>
          <ChartCard title="Matches won by teams across seasons">
              <Bar
                data={teamWinsData}
                options={{
                  responsive: true,
                  plugins: { legend: { position: 'bottom' } },
                  scales: {
                    x: { stacked: true },
                    y: { stacked: true, beginAtZero: true },
                  },
                }}
              />
            </ChartCard>
          </Box>
        )}
      </Box>
      </Container>
  );
}



export default Landing;