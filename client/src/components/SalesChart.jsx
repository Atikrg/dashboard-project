import React from 'react';
import { Card } from 'react-bootstrap';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function SalesChart({ data }) {
  return (
    <Card className="shadow-sm border-0">
      <Card.Header className="bg-white border-0 pt-3">
        <h5 className="mb-0">Sales by Product</h5>
        <small className="text-muted">Revenue breakdown by product</small>
      </Card.Header>
      <Card.Body>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="ProductName" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            <Bar dataKey="TotalRevenue" fill="#8884d8" name="Revenue (₹)" />
          </BarChart>
        </ResponsiveContainer>
      </Card.Body>
    </Card>
  );
}

export default SalesChart;
