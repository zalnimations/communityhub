import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../components/auth";

export const Login = () => {
    const navigate = useNavigate();
    
    const[ user, setUser ] = useState('')
    const auth = useAuth();
    const handleLogin = () => {
        auth.login(user);
        navigate('/', { replace: true });
    }

    return (
        <>
            <h1>
                Log in
            </h1>
            <label>
                Username: <input type='text' onChange={e => setUser(e.target.value)} />
            </label>
            <button onClick={handleLogin}>Log in</button>
            <button onClick={() => navigate('/signup')}>Don't have an account? Sign-up</button>
        </>
    );
}