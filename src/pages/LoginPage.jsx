import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import Button from '../components/common/Button'
import FormInput from '../components/common/FormInput'
import './LoginPage.css'

function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const { login, isLoggedIn } = useAuth()
    const { showToast } = useToast()
    const navigate = useNavigate()

    // Redirect if already logged in
    if (isLoggedIn) {
        navigate('/admin')
        return null
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (login(username, password)) {
            showToast('Welcome back, Admin!', 'success')
            navigate('/admin')
        } else {
            setError('Invalid credentials')
            setTimeout(() => setError(''), 3000)
        }
    }

    return (
        <div className="page">
            <div className="login-page">
                <div className="login-card">
                    <div className="login-header">
                        <div className="login-logo">🔐</div>
                        <h1 className="login-title">Admin Login</h1>
                        <p className="login-subtitle">Enter your credentials to continue</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <FormInput
                            label="Username"
                            id="loginUsername"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            required
                        />

                        <FormInput
                            label="Password"
                            type="password"
                            id="loginPassword"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                            error={error}
                        />

                        <Button type="submit" variant="primary" className="login-btn">
                            Sign In
                        </Button>
                    </form>

                    <div className="login-footer">
                        <Link to="/">← Back to Home</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage
