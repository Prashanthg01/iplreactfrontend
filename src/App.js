import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Landing from './pages/Landing';
import YearAnalysis from './pages/YearAnalysis';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
      <Toolbar>
      <Typography variant="h5" sx={{ flexGrow: 1 }}>IPL Dashboard</Typography>
      <Button color="inherit" component={Link} to="/">Home</Button>
      <Button color="inherit" component={Link} to="/year">Year Analysis</Button>
      </Toolbar>
    </AppBar>

      <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/year" element={<YearAnalysis />} />
      </Routes>
    </BrowserRouter>
  );
}


export default App;