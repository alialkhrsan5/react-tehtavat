import { useState, useEffect } from 'react';
import { fetchData } from '../utils/fetchData';

const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);

  const getMedia = async () => {
    try {
      const mediaJson = await fetchData(import.meta.env.VITE_MEDIA_API + '/media');
      const mediaWithUser = await Promise.all(
        mediaJson.map(async (item) => {
          const userJson = await fetchData(
            import.meta.env.VITE_AUTH_API + '/users/' + item.user_id
          );
          return { ...item, username: userJson.username };
        })
      );
      setMediaArray(mediaWithUser);
    } catch (error) {
      console.error('Error fetching media:', error);
    }
  };

  useEffect(() => {
    getMedia();
  }, []);

  return { mediaArray };
};
const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    try {
      const loginResult = await fetchData(import.meta.env.VITE_AUTH_API + '/auth/login', fetchOptions);
      return loginResult;
    } catch (error) {
      console.error('Kirjautumisvirhe:', error.message);
    }
  };

  return { postLogin };
};
const useUser = () => {
  const getUserByToken = async (token) => {
    const fetchOptions = {
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };
    try {
      const userData = await fetchData(
        import.meta.env.VITE_AUTH_API + '/users/token',
        fetchOptions
      );
      return userData;
    } catch (error) {
      console.error('Virhe käyttäjätietojen haussa:', error.message);
    }
  };

  return { getUserByToken };
};
export { useMedia, useAuthentication, useUser };
