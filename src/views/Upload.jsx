import { useState } from 'react';
import useForm from '../hooks/formHooks';
import { useFile, useMedia } from '../hooks/apiHooks';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
  const [file, setFile] = useState(null);

  const { postFile } = useFile();
  const { postMedia } = useMedia();
  const navigate = useNavigate();

  const initValues = {
    title: '',
    description: '',
  };

  const doUpload = async () => {
    try {
      console.log('Aloitetaan lataus...');
      const token = localStorage.getItem('token');

      const fileResult = await postFile(file, token);
      console.log('Tiedosto ladattu:', fileResult);

      const mediaResult = await postMedia(fileResult, inputs, token);
      console.log('Tiedot tallennettu tietokantaan:', mediaResult);

      navigate('/');
    } catch (e) {
      console.log('Virhe latauksessa:', e.message);
    }
  };

  const { inputs, handleInputChange, handleSubmit } = useForm(doUpload, initValues);

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      setFile(evt.target.files[0]);
    }
  };

  return (
    <>
      <h1>Upload Media</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
          ></textarea>
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
          />
        </div>

        <img
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
          width="200"
          style={{ display: 'block', margin: '20px 0' }}
        />

        <button
          type="submit"
          disabled={!file || inputs.title.length <= 3}
        >
          Upload
        </button>
      </form>
    </>
  );
};

export default Upload;
