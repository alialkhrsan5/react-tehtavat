import { Link, useNavigate } from 'react-router-dom';
import { useUserContext } from '../hooks/contextHooks';
import { useMedia } from '../hooks/apiHooks';
const MediaRow = ({ item }) => {
  const { user } = useUserContext();
  const { deleteMedia } = useMedia();
  const navigate = useNavigate();

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Haluatko varmasti poistaa tämän kuvan?");
    if (confirmDelete) {
      try {
        const token = localStorage.getItem('token');
        await deleteMedia(item.media_id, token);
        alert("Kuva poistettu!");
        navigate(0);
      } catch (error) {
        console.error("Virhe poistossa", error);
      }
    }
  };

  return (
    <tr className="border-b border-gray-600">
      <td className="p-2">
        <img src={item.thumbnail} alt={item.title} className="w-32 object-cover rounded" />
      </td>
      <td className="p-2">{item.title}</td>
      <td className="p-2">{item.description}</td>
      <td className="p-2">{new Date(item.created_at).toLocaleString('fi-FI')}</td>
      <td className="p-2">{item.filesize} KB</td>
      <td className="p-2">{item.media_type}</td>
      <td className="p-2">
        <Link
          to="/single"
          state={{ item }}
          className="text-blue-500 hover:text-blue-400 font-bold mr-3"
        >
          Näytä
        </Link>

        {user && (user.user_id === item.user_id || user.level_name === 'Admin' || user.level_id === 0) && (
          <>
            <button
              className="bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-1 px-3 rounded mr-2"
              onClick={() => console.log("modify nappia painettu:", item)}
            >
              Modify
            </button>

            <button
              className="bg-red-600 hover:bg-red-500 text-white font-bold py-1 px-3 rounded"
              onClick={handleDelete}
            >
              Delete
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

export default MediaRow;
