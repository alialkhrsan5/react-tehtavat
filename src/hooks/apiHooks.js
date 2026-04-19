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

  return { mediaArray, postMedia };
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

export { useMedia, useAuthentication, useUser, useFile };
