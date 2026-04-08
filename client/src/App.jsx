import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import API_URL from './config/api';
import AppNavbar from './components/AppNavbar';
import StatsCards from './components/StatsCards';
import SalesChart from './components/SalesChart';
import TimelineChart from './components/TimelineChart';
import TopProductsTable from './components/TopProductsTable';
import RecentSalesTable from './components/RecentSalesTable';
import UsersTable from './components/UsersTable';
import AddUserModal from './components/AddUserModal';
import AddSaleModal from './components/AddSaleModal';

function App() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [salesData, setSalesData] = useState([]);
  const [timelineData, setTimelineData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [recentSales, setRecentSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showSaleModal, setShowSaleModal] = useState(false);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, usersRes, salesRes, timelineRes] = await Promise.all([
        fetch(`${API_URL}/dashboard/stats`),
        fetch(`${API_URL}/users`),
        fetch(`${API_URL}/sales/summary`),
        fetch(`${API_URL}/sales/timeline?days=30`),
      ]);

      const statsData = await statsRes.json();
      const usersData = await usersRes.json();
      const salesDataRes = await salesRes.json();
      const timelineDataRes = await timelineRes.json();

      if (statsData.success) {
        setStats(statsData.stats);
        setTopProducts(statsData.topProducts || []);
        setRecentSales(statsData.recentSales || []);
      }
      if (usersData.success) setUsers(usersData.data);
      if (salesDataRes.success) setSalesData(salesDataRes.data);
      if (timelineDataRes.success) setTimelineData(timelineDataRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load dashboard data. Please make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" size="lg" />
          <h5 className="mt-3">Loading Dashboard...</h5>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Dashboard</Alert.Heading>
          <p>{error}</p>
          <Button onClick={fetchDashboardData} variant="outline-danger">Retry</Button>
        </Alert>
      </Container>
    );
  }

  return (
    <div className="bg-light" style={{ minHeight: '100vh' }}>
      <AppNavbar onRefresh={fetchDashboardData} />

      <Container fluid className="py-4">
        <StatsCards stats={stats} />

        <Row className="mb-4">
          <Col lg={6}>
            <SalesChart data={salesData} />
          </Col>
          <Col lg={6}>
            <TimelineChart data={timelineData} />
          </Col>
        </Row>

        <Row className="mb-4">
          <Col lg={5}>
            <TopProductsTable products={topProducts} />
          </Col>
          <Col lg={7}>
            <RecentSalesTable sales={recentSales} />
          </Col>
        </Row>

        <Row>
          <Col>
            <UsersTable users={users} />
          </Col>
        </Row>

        <Row className="mt-4">
          <Col>
            <p className="text-center text-muted">
              <i className="bi bi-calendar"></i> Last updated: {new Date().toLocaleString()}
            </p>
          </Col>
        </Row>
      </Container>

      <AddUserModal
        show={showUserModal}
        onHide={() => setShowUserModal(false)}
        onSuccess={fetchDashboardData}
      />
      <AddSaleModal
        show={showSaleModal}
        onHide={() => setShowSaleModal(false)}
        onSuccess={fetchDashboardData}
      />
    </div>
  );
}

export default App;
