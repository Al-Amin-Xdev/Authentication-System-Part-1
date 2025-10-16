import { Outlet } from "react-router";
import "./App.css";
import NavBar from "./Components/NavBar";

function App() {
  return (
    <>
      <div>
        <h1 className="font-bold text-2xl mb-5"> Simple Firebase Authentication System</h1>
        <NavBar></NavBar>
        <Outlet></Outlet>

      </div>
    </>
  );
}

export default App;
