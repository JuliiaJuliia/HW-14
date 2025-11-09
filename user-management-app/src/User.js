import React from "react";
import { connect } from "react-redux";

const User = ({ name, status }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>User Info</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Status:</strong> {status}</p>
    </div>
  );
};

const mapStateToProps = (state) => ({
  name: state.name,
  status: state.status,
});

export default connect(mapStateToProps)(User);
