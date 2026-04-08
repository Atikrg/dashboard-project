import React from 'react';
import { Card, Table } from 'react-bootstrap';

function TopProductsTable({ products }) {
  return (
    <Card className="shadow-sm border-0">
      <Card.Header className="bg-white border-0 pt-3">
        <h5 className="mb-0">Top 5 Products</h5>
        <small className="text-muted">Best selling by revenue</small>
      </Card.Header>
      <Card.Body>
        <div className="table-responsive">
          <Table hover>
            <thead className="bg-light">
              <tr>
                <th>Product</th>
                <th>Units Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, idx) => (
                <tr key={idx}>
                  <td className="fw-semibold">{product.ProductName}</td>
                  <td>{product.totalSold}</td>
                  <td className="text-success">₹{product.revenue?.toLocaleString()}</td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center text-muted">No data available</td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  );
}

export default TopProductsTable;
