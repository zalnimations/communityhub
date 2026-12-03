import { Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { NotFound } from './components/NotFound';
import { NavBar } from './components/NavBar';
import { AuthProvider } from './components/auth';
import { RequireAuth } from './components/requireAuth';

function App() {
  return (
    <AuthProvider>
      <NavBar />
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/profile' element={<RequireAuth><Profile /></RequireAuth>} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
