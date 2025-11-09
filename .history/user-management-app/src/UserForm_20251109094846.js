import React, { useState } from "react";
import { connect } from "react-redux";
import { setUserInfo } from "./redux/actions";

const UserForm = ({ setUserInfo }) => {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "" || status.trim() === "") {
      alert("Заполните все поля!");
      return;
    }
    setUserInfo({ name, status });
    setName("");
    setStatus("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Изменить пользователя</h2>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "5px", width: "200px" }}
        />
      </div>
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Статус"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ padding: "5px", width: "200px" }}
        />
      </div>
      <button type="submit" style={{ padding: "5px 15px" }}>Сохранить</button>
    </form>
  );
};

export default connect(null, { setUserInfo })(UserForm);
