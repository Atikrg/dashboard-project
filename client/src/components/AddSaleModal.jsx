import React, { useState } from 'react';
import { Modal, Form, Button, Row, Col } from 'react-bootstrap';
import API_URL from '../config/api';

function AddSaleModal({ show, onHide, onSuccess }) {
  const [newSale, setNewSale] = useState({ ProductName: '', Quantity: '', Price: '', SaleDate: '', UserID: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/sales`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSale),
      });
      const data = await response.json();
      if (data.success) {
        alert('Sale added successfully!');
        setNewSale({ ProductName: '', Quantity: '', Price: '', SaleDate: '', UserID: '' });
        onHide();
        onSuccess();
      }
    } catch (err) {
      alert('Error adding sale: ' + err.message);
    }
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Add New Sale</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Product Name *</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter product name"
                  value={newSale.ProductName}
                  onChange={(e) => setNewSale({ ...newSale, ProductName: e.target.value })}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Quantity *</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter quantity"
                  value={newSale.Quantity}
                  onChange={(e) => setNewSale({ ...newSale, Quantity: e.target.value })}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Price (₹) *</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter price"
                  value={newSale.Price}
                  onChange={(e) => setNewSale({ ...newSale, Price: e.target.value })}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Sale Date *</Form.Label>
                <Form.Control
                  type="date"
                  value={newSale.SaleDate}
                  onChange={(e) => setNewSale({ ...newSale, SaleDate: e.target.value })}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>User ID</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter user ID"
                  value={newSale.UserID}
                  onChange={(e) => setNewSale({ ...newSale, UserID: e.target.value })}
                />
                <Form.Text className="text-muted">Optional: Assign sale to a user</Form.Text>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          <Button variant="primary" type="submit">Add Sale</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default AddSaleModal;
