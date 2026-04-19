import { useEffect, useState } from 'react';
import { useUser } from '../hooks/apiHooks';

const Profile = () => {
  const [user, setUser] = useState(null);
  const { getUserByToken } = useUser();

  const getUser = async () => {
    try {
      const token = localStorage.getItem('token');

      if (token) {
        const userData = await getUserByToken(token);
        console.log('Profiilitiedot:', userData);


        setUser(userData.user || userData);
      }
    } catch (error) {
      console.error('Profiilin lataus epäonnistui:', error.message);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <>
      <h1>Profile</h1>
      {user ? (
        <div style={{ border: '1px solid #ccc', padding: '20px', maxWidth: '400px' }}>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>User ID:</strong> {user.user_id}</p>
        </div>
      ) : (
        <p>Ladataan profiilia... (Tai et ole kirjautunut sisään)</p>
      )}
    </>
  );
};

export default Profile;
