import { useNavigate } from "react-router-dom"

function Home() {
    const navigate = useNavigate();
    return (
        <div>
            <h1>Go to table data</h1>
            <button onClick={() => navigate("/students")}>Students Data</button>
        </div>
    )
}

export default Home
