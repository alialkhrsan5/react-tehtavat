import { useState, useEffect } from 'react';
import MediaRow from '../components/MediaRow';
import { fetchData } from '../utils/fetchData';

const Home = () => {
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

  return (
    <>
      <h2>My Media</h2>
      <table>
        <thead>
          <tr>
            <th>Thumbnail</th>
            <th>Title</th>
            <th>Description</th>
            <th>Created</th>
            <th>Size</th>
            <th>Type</th>
            {/* Uusi sarake otsikoihin */}
            <th>Owner</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {mediaArray.map((item) => (
            <MediaRow key={item.media_id} item={item} />
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Home;
