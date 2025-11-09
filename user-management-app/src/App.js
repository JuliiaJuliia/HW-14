import React from "react";
import { Provider } from "react-redux";
import store from "./redux/store";
import User from "./User";
import UserForm from "./UserForm";

function App() {
  return (
    <Provider store={store}>
      <div style={{ padding: "30px", fontFamily: "Arial" }}>
        <h1>User Management App</h1>
        <User />
        <UserForm />
      </div>
    </Provider>
  );
}

export default App;
