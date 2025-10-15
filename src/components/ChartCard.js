import { Card, CardContent, Typography } from '@mui/material';

function ChartCard(props) {
  const { title, children } = props;

  return (
    <Card style={{ marginBottom: 16 }}>
    <CardContent>
    <Typography variant="h6" component="div" style={{ marginBottom: 8 }}>
          {title}
         </Typography>
      {children}
      </CardContent>
    </Card>
  );
}



export default ChartCard;