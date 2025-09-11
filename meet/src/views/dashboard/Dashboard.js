import React, { useState } from 'react';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import {
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardHeader,
  MDBBtn,
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBIcon,
  MDBInput,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter
} from 'mdb-react-ui-kit';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';

function AdminDashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'User'
  });

  const toggleModal = () => setModalOpen(!modalOpen);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser({ ...newUser, [name]: value });
  };

  const sendEmail = (user) => {
    const serviceID = 'YOUR_EMAILJS_SERVICE_ID';
    const templateID = 'YOUR_EMAILJS_TEMPLATE_ID';
    const publicKey = 'YOUR_EMAILJS_PUBLIC_KEY';

    const templateParams = {
      to_name: user.name,
      to_email: user.email,
      role: user.role,
      password: user.password
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        alert(`Email sent to ${user.email}`);
      }, (err) => {
        console.error('Failed to send email:', err);
        alert('Failed to send email');
      });
  };

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email || !newUser.password) {
      alert('Please fill all required fields!');
      return;
    }
    const id = users.length + 1;
    const createdUser = { id, ...newUser };
    setUsers([...users, createdUser]);

    // Send email after creating user
    sendEmail(newUser);

    // Reset modal
    setNewUser({ name: '', email: '', password: '', role: 'User' });
    toggleModal();
  };

  return (
    <MDBContainer fluid className="p-0" style={{ backgroundColor: '#f5f6fa', minHeight: '100vh' }}>
      <MDBRow>

        {/* Sidebar */}
        <MDBCol md='2' className='bg-dark text-white min-vh-100 p-3'>
          <h3 className='text-center mb-4'>Admin</h3>
          <ul className='list-unstyled'>
            <li className='mb-3'><MDBIcon fas icon="tachometer-alt" className='me-2' />Dashboard</li>
            <li className='mb-3'><MDBIcon fas icon="users" className='me-2' />Users</li>
            <li className='mb-3'><MDBIcon fas icon="cog" className='me-2' />Settings</li>
          </ul>
        </MDBCol>

        {/* Main Content */}
        <MDBCol md='10' className='p-4'>
          <div className='d-flex justify-content-between align-items-center mb-4'>
            <h2>Dashboard</h2>
            <div className='d-flex align-items-center'>
              <MDBBtn tag={Link} to="/signup" color="primary" className="me-3">
                Go to Sign Up
              </MDBBtn>
              <MDBIcon fas icon="bell" className='me-3' />
              <MDBIcon fas icon="user-circle" />
            </div>
          </div>

          <MDBCard className='shadow-1-strong'>
            <MDBCardHeader className='d-flex justify-content-between align-items-center'>
              <span>Users List</span>
              <MDBBtn color='success' onClick={toggleModal}>
                <MDBIcon fas icon="plus" className='me-2' /> Create User
              </MDBBtn>
            </MDBCardHeader>
            <MDBCardBody>
              <MDBTable striped hover responsive>
                <MDBTableHead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Action</th>
                  </tr>
                </MDBTableHead>
                <MDBTableBody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <MDBBtn size='sm' color='info' className='me-2'>Edit</MDBBtn>
                        <MDBBtn size='sm' color='danger'>Delete</MDBBtn>
                      </td>
                    </tr>
                  ))}
                </MDBTableBody>
              </MDBTable>
            </MDBCardBody>
          </MDBCard>

          <MDBModal show={modalOpen} setShow={setModalOpen} tabIndex='-1'>
            <MDBModalDialog>
              <MDBModalContent>
                <MDBModalHeader>
                  <MDBModalTitle>Create New User</MDBModalTitle>
                  <MDBBtn className='btn-close' color='none' onClick={toggleModal}></MDBBtn>
                </MDBModalHeader>
                <MDBModalBody>
                  <MDBInput 
                    label='Name' 
                    name='name' 
                    value={newUser.name} 
                    onChange={handleChange} 
                    className='mb-3' 
                  />
                  <MDBInput 
                    label='Email' 
                    name='email' 
                    type='email' 
                    value={newUser.email} 
                    onChange={handleChange} 
                    className='mb-3' 
                  />
                  <MDBInput 
                    label='Password' 
                    name='password' 
                    type='password' 
                    value={newUser.password} 
                    onChange={handleChange} 
                    className='mb-3' 
                  />
                  <MDBInput 
                    label='Role' 
                    name='role' 
                    value={newUser.role} 
                    onChange={handleChange} 
                    className='mb-3' 
                  />
                </MDBModalBody>
                <MDBModalFooter>
                  <MDBBtn color='secondary' onClick={toggleModal}>Close</MDBBtn>
                  <MDBBtn color='primary' onClick={handleCreateUser}>Create User</MDBBtn>
                </MDBModalFooter>
              </MDBModalContent>
            </MDBModalDialog>
          </MDBModal>

        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}

export default AdminDashboard;
