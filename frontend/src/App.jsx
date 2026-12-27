import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import "./App.css"

function App() {
    const navigate = useNavigate()
    const [user, setuser] = useState("")
    const [pass, setpass] = useState("")
    const [fail, setfail] = useState("")

    function handleuser(evt) {
        setuser(evt.target.value)
    }

    function handlepass(evt) {
        setpass(evt.target.value)
    }

    function check() {
        setfail("")
        var logindetails = axios.post("http://localhost:5000/login", { "username": user, "password": pass })
        logindetails.then(function (data) {
            if (data.data === true) {
                navigate("/dashboard")
            } else {
                setfail("Login Failed...Retry")
            }
        }).catch(function () {
            setfail("Login Failed...Retry")
        })
    }

    return (
        <>
            <div className="login-page">
                {fail && (
                    <div className="popup" role="alert">
                        <span>{fail}</span>
                        <button className="popup-close" onClick={() => setfail("")} aria-label="Close">×</button>
                    </div>
                )}
                <div className="login-card">
                    <input className="login-input" onChange={handleuser} name="username" placeholder="Enter Mail id"></input>
                    <input className="login-input" onChange={handlepass} name="password" placeholder="Enter Password" />
                    <button className="login-button" onClick={check}>Login</button>
                </div>
            </div>
        </>
    )
}
export default App