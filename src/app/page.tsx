'use client';

import { useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Chip,
} from '@mui/material';
import {
  Add as AddIcon,
  Email as EmailIcon,
  Send as SendIcon,
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
} from '@mui/icons-material';

// Sample data
const initialRequests = [
  { id: 1, customer: 'John Smith', email: 'john@example.com', platform: 'Google', status: 'responded', date: '2026-03-10' },
  { id: 2, customer: 'Jane Doe', email: 'jane@example.com', platform: 'Trustpilot', status: 'sent', date: '2026-03-12' },
  { id: 3, customer: 'Bob Wilson', email: 'bob@example.com', platform: 'Yelp', status: 'pending', date: '2026-03-14' },
  { id: 4, customer: 'Alice Brown', email: 'alice@example.com', platform: 'Google', status: 'pending', date: '2026-03-14' },
];

const statusColors: Record<string, 'default' | 'primary' | 'success' | 'warning' | 'error'> = {
  pending: 'warning',
  sent: 'primary',
  responded: 'success',
};

export default function Dashboard() {
  const [requests, setRequests] = useState(initialRequests);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    customer: '',
    email: '',
    platform: 'Google',
  });

  const totals = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    sent: requests.filter(r => r.status === 'sent').length,
    responded: requests.filter(r => r.status === 'responded').length,
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setFormData({ customer: '', email: '', platform: 'Google' });
  };

  const handleSubmit = () => {
    const newRequest = {
      id: requests.length + 1,
      ...formData,
      status: 'pending' as const,
      date: new Date().toISOString().split('T')[0],
    };
    setRequests([...requests, newRequest]);
    handleClose();
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            ReviewFlow
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Summary Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <EmailIcon sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography color="text.secondary">Total Requests</Typography>
                </Box>
                <Typography variant="h4">{totals.total}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <PendingIcon sx={{ mr: 1, color: 'warning.main' }} />
                  <Typography color="text.secondary">Pending</Typography>
                </Box>
                <Typography variant="h4">{totals.pending}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <SendIcon sx={{ mr: 1, color: 'info.main' }} />
                  <Typography color="text.secondary">Sent</Typography>
                </Box>
                <Typography variant="h4">{totals.sent}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircleIcon sx={{ mr: 1, color: 'success.main' }} />
                  <Typography color="text.secondary">Responded</Typography>
                </Box>
                <Typography variant="h4">{totals.responded}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Review Requests Table */}
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">Review Requests</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleOpen}
              >
                Add Request
              </Button>
            </Box>
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Customer</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Platform</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {requests.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>{row.customer}</TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell>{row.platform}</TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          color={statusColors[row.status]}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{row.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Container>

      {/* Add Request Modal */}
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add Review Request</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Customer Name"
              fullWidth
              value={formData.customer}
              onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <TextField
              label="Platform"
              select
              fullWidth
              value={formData.platform}
              onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
            >
              <MenuItem value="Google">Google</MenuItem>
              <MenuItem value="Trustpilot">Trustpilot</MenuItem>
              <MenuItem value="Yelp">Yelp</MenuItem>
              <MenuItem value="Facebook">Facebook</MenuItem>
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!formData.customer || !formData.email}
          >
            Add Request
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}