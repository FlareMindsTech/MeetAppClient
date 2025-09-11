import React from 'react';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import {
  MDBBtn,
  MDBContainer,
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBInput,
  MDBIcon
} from 'mdb-react-ui-kit';

function SignUp() {
  return (
    <MDBContainer fluid className="p-5" style={{ background: 'linear-gradient(to right, #6a11cb, #2575fc)', minHeight: '100vh' }}>
      
      <MDBCard className='text-black shadow-5-strong m-5' style={{borderRadius: '25px'}}>
        <MDBCardBody>
          <MDBRow>

            {/* Form Section */}
            <MDBCol md='10' lg='6' className='order-2 order-lg-1 d-flex flex-column align-items-center p-4'>
              
              <h2 className="text-center fw-bold mb-5">Sign Up</h2>

              {/* Name */}
              <div className="d-flex flex-row align-items-center mb-4 w-100">
                <MDBIcon fas icon="user" size='lg' className="me-3"/>
                <MDBInput label='Your Name' id='name' type='text' className='w-100 rounded'/>
              </div>

              {/* Email */}
              <div className="d-flex flex-row align-items-center mb-4 w-100">
                <MDBIcon fas icon="envelope" size='lg' className="me-3"/>
                <MDBInput label='Your Email' id='email' type='email' className='w-100 rounded'/>
              </div>

              {/* Phone Number */}
              <div className="d-flex flex-row align-items-center mb-4 w-100">
                <MDBIcon fas icon="phone" size='lg' className="me-3"/>
                <MDBInput label='Phone Number' id='phone' type='text' className='w-100 rounded'/>
              </div>

              {/* Password */}
              <div className="d-flex flex-row align-items-center mb-4 w-100">
                <MDBIcon fas icon="lock" size='lg' className="me-3"/>
                <MDBInput label='Create Password' id='password' type='password' className='w-100 rounded'/>
              </div>

              {/* Confirm Password */}
              <div className="d-flex flex-row align-items-center mb-4 w-100">
                <MDBIcon fas icon="key" size='lg' className="me-3"/>
                <MDBInput label='Confirm Password' id='confirmPassword' type='password' className='w-100 rounded'/>
              </div>

              <MDBBtn className='mb-4 w-100' size='lg' style={{ backgroundColor: '#2575fc', borderRadius: '20px' }}>Sign Up</MDBBtn>

              <p className="text-center mt-3">Already have an account? <a href="#!">Login here</a></p>

            </MDBCol>

            {/* Image Section */}
            <MDBCol md='10' lg='6' className='order-1 order-lg-2 d-flex align-items-center justify-content-center p-4'>
              <MDBCardImage 
                src='https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp' 
                fluid 
                className="rounded" 
                style={{ maxHeight: '500px', objectFit: 'cover' }}
              />
            </MDBCol>

          </MDBRow>
        </MDBCardBody>
      </MDBCard>

    </MDBContainer>
  );
}

export default SignUp;
