import { useNavigate } from "react-router-dom";

export const Signup = () => {
    const navigate = useNavigate();
    
    return (
        <>
            <h1>
                Sign-up
            </h1>
            <button onClick={() => navigate('/login')}>Already have an account? Log-in</button>
        </>
    );
}