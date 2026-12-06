import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentTable from "./pages/StudentTable";
import "./App.css"
import CreateStudent from "./pages/CreateStudent";
import EditStudent from "./pages/EditStudent";
import ViewStudent from "./pages/ViewStudent";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<StudentTable />} />
        <Route path="/students/create" element={<CreateStudent />} />
        <Route path="/students/edit/:studentid" element={<EditStudent />} />
        <Route path="/students/view/:studentid" element={<ViewStudent />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
