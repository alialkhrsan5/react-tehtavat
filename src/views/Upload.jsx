import { useState } from 'react';
import useForm from '../hooks/formHooks';
import { useFile, useMedia } from '../hooks/apiHooks';
import { useNavigate } from 'react-router-dom';

const Upload = () => {
  const [file, setFile] = useState(null);
  const { postFile } = useFile();
  const { postMedia } = useMedia();
  const navigate = useNavigate();

  const initValues = { title: '', description: '' };

  const { inputs, handleInputChange, handleSubmit } = useForm(doUpload, initValues);

  async function doUpload() {
    try {
      const token = localStorage.getItem('token');
      const fileResult = await postFile(file, token);
      await postMedia(fileResult, inputs, token);
      navigate('/');
    } catch (e) {
      console.log('Virhe latauksessa:', e.message);
    }
  }

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      setFile(evt.target.files[0]);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-gray-800 p-6 rounded-lg shadow-lg text-white">
      <h1 className="text-2xl font-bold mb-6 text-center">Upload Media</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label htmlFor="title" className="mb-1 font-semibold">Title</label>
          <input
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
            className="p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="description" className="mb-1 font-semibold">Description</label>
          <textarea
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
            className="p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
          ></textarea>
        </div>

        <div className="flex flex-col">
          <label htmlFor="file" className="mb-1 font-semibold">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*, video/*"
            onChange={handleFileChange}
            className="p-2 bg-gray-700 rounded text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />
        </div>

        <img
          src={file ? URL.createObjectURL(file) : 'https://placehold.co/200?text=Choose+image'}
          alt="preview"
          className="w-full h-48 object-cover rounded mt-2 bg-gray-700"
        />

        <button
          type="submit"
          disabled={!file || inputs.title.length <= 3}
          className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded transition-colors"
        >
          Upload
        </button>
      </form>
    </div>
  );
};

export default Upload;
