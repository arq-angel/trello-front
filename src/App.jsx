import "./App.css";
import { Button } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import { FaHome } from "react-icons/fa";

function App() {
  toast.success("Hello!");

  return (
    <>
      <Button>Click Me!</Button>
      <h1>Coming Soon...</h1>
      <FaHome />

      <ToastContainer />
    </>
  );
}

export default App;
