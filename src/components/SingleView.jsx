const SingleView = (props) => {
  const { item, setSelectedItem } = props;

  return (
    <dialog open>
      <h3>{item.title}</h3>

      {item.media_type.includes('video') ? (
        <video controls src={item.filename} style={{ maxWidth: '100%' }}></video>
      ) : (
        <img src={item.filename} alt={item.title} style={{ maxWidth: '100%' }} />
      )}

      <p>{item.description}</p>

      <button onClick={() => setSelectedItem(null)}>Sulje</button>
    </dialog>
  );
};

export default SingleView;
