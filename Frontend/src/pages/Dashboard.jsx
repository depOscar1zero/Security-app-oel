import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Panel de Control</h1>
            {user && (
                <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '5px' }}>
                    <h3>Biemvenido, {user.name || 'Usuario'}</h3>
                    <p>Rol: <strong>{user.role}</strong></p>
                    <p>ID: <small>{user.id}</small></p>
                </div>
            )}
            <button
                onClick={logout}
                style={{ marginTop: '20px', padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}
            >
                Cerrar Sesión
            </button>
        </div> 
    );
};

export default Dashboard;
