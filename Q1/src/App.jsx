import  { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(liked);
  };

  return (
    <button
      onClick={toggleLike}
      style={{
        fontSize: "30px",
        background: "none",
        border: "none",
        cursor: "pointer"
      }}
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}

export default LikeButton;