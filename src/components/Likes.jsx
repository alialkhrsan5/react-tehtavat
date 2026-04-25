import { useEffect, useState } from 'react';
import { useLike } from '../hooks/apiHooks';
import { useUserContext } from '../hooks/contextHooks';

const Likes = ({ item }) => {
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);

  const { postLike, deleteLike, getLikeCountByMediaId, getLikeByUser } = useLike();
  const { user } = useUserContext();

  const getLikes = async () => {
    try {
      const countResult = await getLikeCountByMediaId(item.media_id);
      setLikeCount(countResult ? countResult.count : 0);

      if (user) {
        const token = localStorage.getItem('token');
        const userLikeResult = await getLikeByUser(item.media_id, token);

        if (userLikeResult && userLikeResult.like_id) {
          setUserLike(userLikeResult);
        } else if (userLikeResult && userLikeResult.length > 0) {
          setUserLike(userLikeResult[0]);
        } else {
          setUserLike(null);
        }
      }
    } catch (e) {
      console.log('getLikes error:', e.message);
    }
  };

  useEffect(() => {
    getLikes();
  }, [item, user]);

  const handleLikeClick = async () => {
    try {
      const token = localStorage.getItem('token');

      if (userLike) {
        await deleteLike(userLike.like_id, token);
      } else {
        await postLike(item.media_id, token);
      }

      getLikes();

    } catch (e) {
      console.log('handleLikeClick error:', e.message);
    }
  };

  return (
    <div className="flex items-center gap-2 mt-4">
      <span className="text-white font-bold text-lg">
        {likeCount} ❤️
      </span>

      {user && (
        <button
          onClick={handleLikeClick}
          className={`flex items-center gap-1 font-bold py-1 px-3 rounded transition-colors ${
            userLike
              ? 'bg-red-600 hover:bg-red-500 text-white'
              : 'bg-gray-600 hover:bg-gray-500 text-white'
          }`}
        >
          {userLike ? 'Peru tykkäys' : 'Tykkää'}
        </button>
      )}
    </div>
  );
};

export default Likes;
