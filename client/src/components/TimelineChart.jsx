import React from 'react';
import { Card } from 'react-bootstrap';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function TimelineChart({ data }) {
  return (
    <Card className="shadow-sm border-0">
      <Card.Header className="bg-white border-0 pt-3">
        <h5 className="mb-0">Daily Revenue Trend</h5>
        <small className="text-muted">Last 30 days revenue</small>
      </Card.Header>
      <Card.Body>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="SaleDate" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            <Line type="monotone" dataKey="DailyRevenue" stroke="#ff7300" name="Revenue (₹)" />
          </LineChart>
        </ResponsiveContainer>
      </Card.Body>
    </Card>
  );
}

export default TimelineChart;
