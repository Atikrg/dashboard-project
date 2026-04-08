import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';

function StatsCards({ stats }) {
  const cards = [
    {
      label: 'Total Users',
      value: stats?.totalUsers || 0,
      icon: 'bi-people',
      color: 'primary',
    },
    {
      label: 'Products Sold',
      value: stats?.totalProductsSold || 0,
      icon: 'bi-box-seam',
      color: 'success',
    },
    {
      label: 'Total Revenue',
      value: `₹${stats?.totalRevenue?.toLocaleString() || 0}`,
      icon: 'bi-currency-rupee',
      color: 'warning',
    },
    {
      label: 'Unique Products',
      value: stats?.uniqueProducts || 0,
      icon: 'bi-grid',
      color: 'info',
    },
  ];

  return (
    <Row className="mb-4 g-4">
      {cards.map((card) => (
        <Col md={3} sm={6} key={card.label}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-muted mb-2">{card.label}</h6>
                  <h2 className={`mb-0 fw-bold text-${card.color}`}>{card.value}</h2>
                </div>
                <div className={`bg-${card.color} bg-opacity-10 p-3 rounded-circle`}>
                  <i className={`bi ${card.icon} fs-1 text-${card.color}`}></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default StatsCards;
