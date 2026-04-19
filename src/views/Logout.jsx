import { useEffect } from 'react';
import { useUserContext } from '../hooks/contextHooks';

const Logout = () => {
  const { handleLogout } = useUserContext();

  // useEffect ajaa tämän koodin automaattisesti kerran
  useEffect(() => {
    handleLogout();
  }, []);

  return <p>Kirjaudutaan ulos...</p>;
};

export default Logout;
