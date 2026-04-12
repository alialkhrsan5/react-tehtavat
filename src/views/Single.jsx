import { useLocation, useNavigate } from 'react-router';

const Single = () => {
  // useLocation()-koukulla saamme kiinni tiedot, jotka Link lähetti
  const { state } = useLocation();
  const item = state.item;

  // useNavigate()-koukulla voimme tehdä "Takaisin"-napin
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center' }}>
      <button onClick={() => navigate(-1)}>⬅ Takaisin</button>

      <h2>{item.title}</h2>

      {item.media_type.includes('video') ? (
        <video controls src={item.filename} style={{ maxWidth: '100%', height: 'auto' }}></video>
      ) : (
        <img src={item.filename} alt={item.title} style={{ maxWidth: '100%', height: 'auto' }} />
      )}

      <p>{item.description}</p>
      <p>Koko: {item.filesize} tavua</p>
    </div>
  );
};

export default Single;
