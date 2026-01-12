import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: '20px'}}>
      <h1>Tienda en Linea</h1>
      <p>Estado de sesión: {user ? `Conectado como ${user.role}` : 'No conectado'}</p>
    </div>
  );
}

export default App;