import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"

function ViewStudent() {
    const { studentid } = useParams();
    const navigate = useNavigate();

    const [studentData, setStudentData] = useState({});

    useEffect(() => {
        fetch(`http://localhost:8000/students/${studentid}`)
            .then((res) => res.json())
            .then((data) => setStudentData(data))
            .catch((err) => console.log(err.message))
    }, []);

    return (
        <div>
            <h1>View Student Details</h1>
            {studentData && <div>
                <p><strong>ID: </strong>{studentData.id}</p>
                <p><strong>Name: </strong>{studentData.name}</p>
                <p><strong>Place: </strong>{studentData.place}</p>
                <p><strong>Phone: </strong>{studentData.phone}</p>
            </div>}
            <button onClick={() => navigate("/students")}>Back</button>
        </div>
    )
}

export default ViewStudent
