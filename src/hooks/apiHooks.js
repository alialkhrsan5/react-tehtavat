import { useEffect, useState } from 'react';
import { fetchData } from '../utils/fetchData';

const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);

  const getMedia = async () => {
    try {
      const media = await fetchData(import.meta.env.VITE_MEDIA_API + '/media');
      setMediaArray(media);
    } catch (error) {
      console.error('getMedia error', error.message);
    }
  };

  useEffect(() => {
    getMedia();
  }, []);

  const postMedia = async (fileData, inputs, token) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: inputs.title,
        description: inputs.description,
        filename: fileData.data.filename,
        filesize: fileData.data.filesize,
        media_type: fileData.data.media_type,
      }),
    };

    try {
      const response = await fetchData(import.meta.env.VITE_MEDIA_API + '/media', fetchOptions);
      return response;
    } catch (error) {
      console.error('postMedia error', error.message);
    }
  };

  // UUSI FUNKTIO 1: Poistetaan media (Lab 2, vaihe 8)
  const deleteMedia = async (id, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };
    try {
      return await fetchData(import.meta.env.VITE_MEDIA_API + '/media/' + id, fetchOptions);
    } catch (error) {
      console.error('deleteMedia error', error.message);
    }
  };

  const modifyMedia = async (data, id, token) => {
    const fetchOptions = {
      method: 'PUT',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    };
    try {
      return await fetchData(import.meta.env.VITE_MEDIA_API + '/media/' + id, fetchOptions);
    } catch (error) {
      console.error('modifyMedia error', error.message);
    }
  };

  return { mediaArray, postMedia, deleteMedia, modifyMedia };
};

const useFile = () => {
  const postFile = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);

    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
      },
      body: formData,
    };

    try {
      const response = await fetchData(import.meta.env.VITE_UPLOAD_SERVER + '/upload', fetchOptions);
      return response;
    } catch (error) {
      console.error('postFile error', error.message);
    }
  };

  return { postFile };
};

const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputs),
    };
    try {
      return await fetchData(import.meta.env.VITE_AUTH_API + '/auth/login', fetchOptions);
    } catch (error) {
      console.error('Kirjautumisvirhe:', error.message);
    }
  };
  return { postLogin };
};

const useUser = () => {
  const getUserByToken = async (token) => {
    const fetchOptions = { headers: { Authorization: 'Bearer ' + token } };
    try {
      return await fetchData(import.meta.env.VITE_AUTH_API + '/users/token', fetchOptions);
    } catch (error) {
      console.error('Virhe käyttäjätietojen haussa:', error.message);
    }
  };

  const postUser = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inputs),
    };
    try {
      return await fetchData(import.meta.env.VITE_AUTH_API + '/users', fetchOptions);
    } catch (error) {
      console.error('Rekisteröintivirhe:', error.message);
    }
  };
  return { getUserByToken, postUser };
};
const useLike = () => {
  const postLike = async (media_id, token) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ media_id }),
    };
    try {
      return await fetchData(import.meta.env.VITE_MEDIA_API + '/likes', fetchOptions);
    } catch (error) {
      console.error('postLike error', error.message);
    }
  };

  const deleteLike = async (like_id, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: { Authorization: 'Bearer ' + token },
    };
    try {
      return await fetchData(import.meta.env.VITE_MEDIA_API + '/likes/' + like_id, fetchOptions);
    } catch (error) {
      console.error('deleteLike error', error.message);
    }
  };

  const getLikeCountByMediaId = async (media_id) => {
    try {
      return await fetchData(import.meta.env.VITE_MEDIA_API + '/likes/count/' + media_id);
    } catch (error) {
      console.error('getLikeCountByMediaId error', error.message);
    }
  };

  const getLikeByUser = async (media_id, token) => {
    const fetchOptions = {
      headers: { Authorization: 'Bearer ' + token },
    };
    try {

      const url = import.meta.env.VITE_MEDIA_API + '/likes/bymedia/user/' + media_id;
      return await fetchData(url, fetchOptions);
    } catch (error) {
      console.error('getLikeByUser error', error.message);
    }
  };

  return { postLike, deleteLike, getLikeCountByMediaId, getLikeByUser };
};
export { useMedia, useAuthentication, useUser, useFile, useLike };
