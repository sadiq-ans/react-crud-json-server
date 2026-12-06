import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function StudentTable() {

    const [students, setStudents] = useState([]);
    const navigate = useNavigate();

    const DisplayDetails = (id) => {
        navigate(`/students/view/${id}`)
    }

    const EditDatails = (id) => {
        navigate(`/students/edit/${id}`)
    }

    const RemoveStudent = (id) => {
        if (window.confirm("Are you sure want to delete?")) {
            fetch(`http://localhost:8000/students/${id}`,
                {
                    method: 'DELETE',
                }
            )
                .then((res) => alert("Student deleted successfully!"), navigate("/students"), window.location.reload())
                .catch((err) => console.log(err.message))
        }
    }

    useEffect(() => {
        fetch("http://localhost:8000/students")
            .then((res) => res.json())
            .then((data) => setStudents(data))
            .catch((err) => console.log(err.message))
    }, []);

    return (
        <div>
            <h1>Student Records</h1>
            <Link to="/students/create">Add New</Link>
            <table>
                <thead>
                    <tr>
                        <th>No:</th>
                        <th>Name</th>
                        <th>Place</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.length > 0 ? (
                            students.map((student, index) => (
                                <tr key={student.id}>
                                    <td>{index + 1}</td>
                                    <td>{student.name}</td>
                                    <td>{student.place}</td>
                                    <td>{student.phone}</td>
                                    <td>
                                        <button onClick={() => DisplayDetails(student.id)}>View</button>
                                        <button onClick={() => EditDatails(student.id)}>Edit</button>
                                        <button onClick={() => RemoveStudent(student.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">No students yet</td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}

export default StudentTable
