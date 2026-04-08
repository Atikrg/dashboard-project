import React, { useState } from 'react';
import { Modal, Form, Button } from 'react-bootstrap';
import API_URL from '../config/api';

function AddUserModal({ show, onHide, onSuccess }) {
  const [newUser, setNewUser] = useState({ FullName: '', Email: '', Role: 'User' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });
      const data = await response.json();
      if (data.success) {
        alert('User added successfully!');
        setNewUser({ FullName: '', Email: '', Role: 'User' });
        onHide();
        onSuccess();
      }
    } catch (err) {
      alert('Error adding user: ' + err.message);
    }
  };

  return (
    <Modal show={show} onHide={onHide}>
      <Modal.Header closeButton>
        <Modal.Title>Add New User</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Full Name *</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter full name"
              value={newUser.FullName}
              onChange={(e) => setNewUser({ ...newUser, FullName: e.target.value })}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email *</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={newUser.Email}
              onChange={(e) => setNewUser({ ...newUser, Email: e.target.value })}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Role</Form.Label>
            <Form.Select
              value={newUser.Role}
              onChange={(e) => setNewUser({ ...newUser, Role: e.target.value })}
            >
              <option value="User">User</option>
              <option value="Manager">Manager</option>
              <option value="Admin">Admin</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          <Button variant="primary" type="submit">Add User</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default AddUserModal;
