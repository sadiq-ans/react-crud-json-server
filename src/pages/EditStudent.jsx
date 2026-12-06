import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent() {
    const { studentid } = useParams();
    const navigate = useNavigate();

    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [place, setPlace] = useState("");
    const [phone, setPhone] = useState("");
    const [validation, setValidation] = useState(false)

    useEffect(() => {
        fetch(`http://localhost:8000/students/${studentid}`)
            .then((res) => res.json())
            .then((data) => {
                setId(data.id)
                setName(data.name)
                setPlace(data.place)
                setPhone(data.phone)
            })
            .catch((err) => console.log(err.message))
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        const studentData = { id, name, place, phone };

        fetch(`http://localhost:8000/students/${studentid}`,
            {
                method: 'PUT',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(studentData)
            }
        )
            .then((res) => alert("Student updated successfully!"), navigate("/students"))
            .catch((err) => console.log(err.message))
    }
    return (
        <div>
            <h1>Edit Student</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="">ID:</label>
                <input type="text" id="id" name="id" required value={id} onChange={(e) => setId(e.target.value)} onMouseDown={() => setValidation(true)} />
                {id.length === 0 && validation && <span className="s-error">Please enter your id..</span>}
                <br />

                <label htmlFor="">Name:</label>
                <input type="text" id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} onMouseDown={() => setValidation(true)} />
                {name.length === 0 && validation && <span className="s-error">Please enter your name..</span>}
                <br />

                <label htmlFor="">Place:</label>
                <input type="text" id="place" name="place" required value={place} onChange={(e) => setPlace(e.target.value)} onMouseDown={() => setValidation(true)} />
                {place.length === 0 && validation && <span className="s-error">Please enter your place..</span>}
                <br />

                <label htmlFor="">Phone:</label>
                <input type="text" id="phone" name="phone" required value={phone} onChange={(e) => setPhone(e.target.value)} onMouseDown={() => setValidation(true)} />
                {phone.length === 0 && validation && <span className="s-error">Please enter your mobile number..</span>}
                <br />

                <button type="submit">Update</button>
                <button type="button" onClick={() => navigate("/students")}>Back</button>
            </form>
        </div>
    )
}

export default EditStudent
