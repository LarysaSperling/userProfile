import User from "./components/user";
import UserForm from "./components/userForm";
import "./index.css";

function App() {
  return (
    <div className="page">
      <div className="container">
        <div className="topLine"></div>
        <h1>User Profile</h1>

        <User />
        <UserForm />
      </div>
    </div>
  );
}

export default App;
