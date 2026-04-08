import React from 'react';
import { Card, Table, Badge } from 'react-bootstrap';

function UsersTable({ users }) {
  return (
    <Card className="shadow-sm border-0">
      <Card.Header className="bg-white border-0 pt-3">
        <h5 className="mb-0">User Management</h5>
        <small className="text-muted">Registered users list</small>
      </Card.Header>
      <Card.Body className="p-0">
        <div className="table-responsive">
          <Table hover className="mb-0">
            <thead className="bg-light">
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Registered Date</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.UserID}>
                  <td>{user.UserID}</td>
                  <td className="fw-semibold">{user.FullName}</td>
                  <td>{user.Email}</td>
                  <td>
                    <Badge bg={user.Role === 'Admin' ? 'danger' : user.Role === 'Manager' ? 'warning' : 'secondary'}>
                      {user.Role}
                    </Badge>
                  </td>
                  <td>{new Date(user.CreatedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  );
}

export default UsersTable;
