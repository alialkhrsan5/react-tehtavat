import { Link, Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { useUserContext } from '../hooks/contextHooks';

const Layout = () => {
  const { user, handleAutoLogin } = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  return (
    <>
      <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
        <ul style={{ listStyle: 'none', display: 'flex', gap: '15px', padding: 0, alignItems: 'center' }}>
          <li><Link to="/">Home</Link></li>

          {user ? (
            <>
              <li><Link to="/profile">Profile</Link></li>
              <li><Link to="/upload">Upload</Link></li>
              <li><Link to="/logout">Logout</Link></li>
              {/* Näytetään käyttäjän nimi, jotta tiedetään kuka on sisällä */}
              <li style={{ marginLeft: 'auto', fontWeight: 'bold' }}>
                Käyttäjä: {user.username}
              </li>
            </>
          ) : (
            <li><Link to="/login">Login</Link></li>
          )}
        </ul>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
