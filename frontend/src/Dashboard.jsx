import { useNavigate } from "react-router-dom"
import "./App.css"

function Dashboard() {
    const navigate = useNavigate()

    function logout() {
        navigate("/")
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h2 className="dashboard-logo">Login React App</h2>
                <button className="logout-button" onClick={logout}>Logout</button>
            </header>

            <main className="dashboard-content">
                <h1 className="dashboard-title">Dashboard</h1>
                <p className="dashboard-subtitle">You have logged in successfully.</p>
            </main>
        </div>
    )
}
export default Dashboard
