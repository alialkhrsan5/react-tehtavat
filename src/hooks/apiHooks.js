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

export { useMedia };
