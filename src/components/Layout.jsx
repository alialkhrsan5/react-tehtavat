import { Link, Outlet } from 'react-router';

const Layout = () => {
  return (
    <div>
      <nav>
        <ul style={{ display: 'flex', gap: '15px', listStyle: 'none', padding: '10px', background: '#eee' }}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
          <li>
            <Link to="/upload">Upload</Link>
          </li>
        </ul>
      </nav>
      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
