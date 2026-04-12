import { Link } from 'react-router-dom';

const MediaRow = ({ item }) => {
  return (
    <tr>
      <td>
        <img src={item.thumbnail} alt={item.title} />
      </td>
      <td>{item.title}</td>
      <td>{item.description}</td>
      <td>{new Date(item.created_at).toLocaleString('fi-FI')}</td>
      <td>{(item.filesize / 1024).toFixed(2)} KB</td>
      <td>{item.media_type}</td>
      {/* Näytetään haettu käyttäjänimi tässä */}
      <td>{item.username}</td>
      <td>
        <Link to="/single" state={{ item }}>
          Näytä
        </Link>
      </td>
    </tr>
  );
};

export default MediaRow;
