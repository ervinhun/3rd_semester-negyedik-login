import { useState } from 'react'
import './App.css'

function App() {
    const [form, setForm] = useState({
        email: "",
        password: "",
        passwordRepeat: ""
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    function validatePassword() {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
            return "Please enter a valid email address.";
        }
        if (form.password.length < 6 || form.passwordRepeat.length < 6) {
            return "Password must be at least 6 characters long"
        }
        else if (form.password !== form.passwordRepeat) {
            return "Passwords do not match"
        }
        const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{6,}$/;
        if (!strongPassword.test(form.password)) {
            return "Password must contain upper + lower case letters, a number, and a special character.";
        }
        return null
    }

    const register = () => {
        const error = validatePassword()
        if (error !== null) {
            alert(error)
            return
        }
        console.log(form)
    }

    return (
        <div style={{ maxWidth: "300px", margin: "2rem auto" }}>
            <h2>Register</h2>
            <div>
                <label>Email:</label><br />
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Password:</label><br />
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                />
            </div>
            <div>
                <label>Repeat Password:</label><br />
                <input
                    type="password"
                    name="passwordRepeat"
                    value={form.passwordRepeat}
                    onChange={handleChange}
                />
            </div>
            <button onClick={register} style={{ marginTop: "1rem" }}>Register</button>
        </div>
    );
}

export default App
