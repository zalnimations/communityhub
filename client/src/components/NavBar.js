import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/auth';

export const NavBar = () => {
    const auth = useAuth();

    return (
        <nav>
            <NavLink to='/'>Dashboard</NavLink>
            {auth.user && (<NavLink to='/profile'>Profile</NavLink>)}
            {!auth.user && (<NavLink to='/login'>Login</NavLink>)}
        </nav>
    );
}