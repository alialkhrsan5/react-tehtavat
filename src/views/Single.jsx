import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import Likes from '../components/Likes';

const SingleView = () => {
  const navigate = useNavigate();
  const { state } = useLocation();


  if (!state || !state.item) {
    return <Navigate to="/" />;
  }

  const item = state.item;

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-gray-900 p-8 rounded-2xl shadow-2xl text-white border border-gray-800">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 bg-gray-800 hover:bg-gray-700 text-blue-400 px-5 py-2 rounded-full transition-all flex items-center gap-2 font-semibold"
      >
        &larr; Takaisin
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <img
            src={item.filename}
            alt={item.title}
            className="w-full h-auto rounded-xl shadow-2xl border-4 border-gray-800 object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              {item.title}
            </h1>
            <p className="text-gray-400 text-xl mb-8 leading-relaxed italic">
              "{item.description}"
            </p>

            <div className="bg-gray-800/50 p-6 rounded-xl space-y-3 text-sm border border-gray-700">
              <p><span className="text-blue-400 font-bold uppercase tracking-wider mr-2 text-xs">Ladattu:</span>
                 {new Date(item.created_at).toLocaleString('fi-FI')}</p>
              <p><span className="text-blue-400 font-bold uppercase tracking-wider mr-2 text-xs">Koko:</span>
                 {(item.filesize / 1024).toFixed(2)} KB</p>
              <p><span className="text-blue-400 font-bold uppercase tracking-wider mr-2 text-xs">Tyyppi:</span>
                 {item.media_type}</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800">
            <Likes item={item} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleView;
