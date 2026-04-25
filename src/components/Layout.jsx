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
      <nav className="p-3 border-b border-gray-300 mb-5">
        <ul className="flex gap-4 items-center *:text-blue-600 *:font-semibold hover:*:text-blue-800">
          <li><Link to="/">Home</Link></li>

          {user ? (
            <>
              <li><Link to="/profile">Profile</Link></li>
              <li><Link to="/upload">Upload</Link></li>
              <li><Link to="/logout">Logout</Link></li>
              <li className="ml-auto text-black !font-bold">
                Käyttäjä: {user.username}
              </li>
            </>
          ) : (
            <li><Link to="/login">Login</Link></li>
          )}
        </ul>
      </nav>

      <main className="p-4">
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
