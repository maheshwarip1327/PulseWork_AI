import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";

function Comments() {
  let [comment, setComment] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/comments?limit=15")
      .then((data) => {
        let com = data.data.comments;
        setComment(com);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <Header />
      <main className="comments-page">
        <h1 className="comments-heading">Comments</h1>

        <div className="comments-container">
          {comment.length > 0 ? (
            <div className="comments-grid">
              {comment.map((e) => (
                <article key={e.id} className="comment-card">
                  <div className="comment-top">
                    <span className="comment-badge">Comment {e.id}</span>
                    <span className="comment-likes">Likes: {e.likes}</span>
                  </div>

                  <p className="comment-body">"{e.body}"</p>

                  <div className="comment-meta">
                    <span>Post ID: {e.postId}</span>
                    <span>User ID: {e.user?.id}</span>
                  </div>

                  <div className="comment-user">
                    <span className="comment-user-name">
                      {e.user?.fullName}
                    </span>
                    <span className="comment-user-handle">
                      @{e.user?.username}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <h2 className="comments-loading">Loading Comments</h2>
          )}
        </div>
      </main>
    </>
  );
}

export default Comments;