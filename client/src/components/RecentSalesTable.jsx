import React from 'react';
import { Card, Table } from 'react-bootstrap';

function RecentSalesTable({ sales }) {
  return (
    <Card className="shadow-sm border-0">
      <Card.Header className="bg-white border-0 pt-3">
        <h5 className="mb-0">Recent Sales</h5>
        <small className="text-muted">Latest transactions</small>
      </Card.Header>
      <Card.Body className="p-0">
        <div className="table-responsive">
          <Table hover className="mb-0">
            <thead className="bg-light">
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale, idx) => (
                <tr key={idx}>
                  <td className="fw-semibold">{sale.ProductName}</td>
                  <td>{sale.Quantity}</td>
                  <td>₹{sale.Price?.toLocaleString()}</td>
                  <td className="text-primary">₹{(sale.Quantity * sale.Price)?.toLocaleString()}</td>
                  <td>{new Date(sale.SaleDate).toLocaleDateString()}</td>
                </tr>
              ))}
              {sales.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted">No recent sales</td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  );
}

export default RecentSalesTable;
