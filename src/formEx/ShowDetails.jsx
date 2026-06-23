import React from "react";
import "./ShowDetails.css";

import { FaEnvelope, FaUser, FaLock } from "react-icons/fa";

function ShowDetails({ data }) {
  return (
    <div className="show-details-container">
      <div className="show-details-card">
        <h3>Show Details</h3>

        <div className="detail-box">
          <FaEnvelope className="icon" />
          <div>
            <strong>Email</strong>
            <p>{data.Email}</p>
          </div>
        </div>

        <div className="detail-box">
          <FaUser className="icon" />
          <div>
            <strong>User Name</strong>
            <p>{data.UserName}</p>
          </div>
        </div>

        <div className="detail-box">
          <FaLock className="icon" />
          <div>
            <strong>Password</strong>
            <p>{data.Password}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowDetails;
/*

*************WITH ICONS WITHOUT BOX ********
import { FaEnvelope, FaUser, FaLock } from "react-icons/fa";

function ShowDetails({ data }) {
  return (
    <div className="show-details-container">
      <div className="show-details-card">
        <h3>Show Details</h3>

        <div className="detail-row">
          <FaEnvelope className="icon" />
          <span>{data.Email}</span>
        </div>

        <div className="detail-row">
          <FaUser className="icon" />
          <span>{data.UserName}</span>
        </div>

        <div className="detail-row">
          <FaLock className="icon" />
          <span>{data.Password}</span>
        </div>
      </div>
    </div>
  );
}

export default ShowDetails;
/*

******WITHOUT ICONS*******
function ShowDetails({ data }) {
  return (
    <div className="show-details-container">
      <div className="show-details-card">
        <h3>Show Details</h3>

        <p>
          <strong>Email:</strong> {data.Email}
        </p>

        <p>
          <strong>User Name:</strong> {data.UserName}
        </p>

        <p>
          <strong>Password:</strong> {data.Password}
        </p>
      </div>
    </div>
  );
}

export default ShowDetails;*/
