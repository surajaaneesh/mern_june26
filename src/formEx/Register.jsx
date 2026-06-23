import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Alert from 'react-bootstrap/Alert';
import '../formEx/Register.css'

function Register({registerData}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userName, setUserName] = useState("");
  const [flag, setFlag] = useState(false);
  const onFormSubmit = (e) => {
    e.preventDefault();
    if (!email?.trim() || !password?.trim() || !userName?.trim()) {
      console.log("All fields are mandatory");
      setFlag(true);
    } else {
      console.log("email " + email);
      console.log("pwd " + password);
      console.log("name" + userName);
     registerData(email,password,userName)
      setFlag(false);
    }
  };
  let flagMsg = "";
  if (flag) {
    flagMsg = (
      <div>
        <Alert variant="danger">Email |Password|Username are mandatory.</Alert>
      </div>
    );
  }

  return (
    <div className="register-container">
      <div className="register-form">
     <h2>Register</h2>
      <Form onSubmit={onFormSubmit}>
        <Form.Group className="mb-3" controlId="formRegn">
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formRegn">
          <Form.Control
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="formRegn">
          <Form.Control
            type="text"
            placeholder="User Name"
            value={userName}
            onChange={(e) => {
              setUserName(e.target.value);
            }}
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          Register
        </Button>
      </Form>
      </div>
     {/*  **1..**<div>{flagMsg}</div> */}
     {/***2.**  {flag?flagMsg:null} */}
     {flag&& <div>{flagMsg}</div>}
    </div>
  );
}

export default Register;
