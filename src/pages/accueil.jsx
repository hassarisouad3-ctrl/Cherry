import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import {collection,addDoc, onSnapshot, query,orderBy,updateDoc,doc,arrayUnion,arrayRemove} from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { clearUser } from "../redux/userSlice";
import { setPosts } from "../redux/postsSlice";
import "./Accueil.css";

const compressImage = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 800;
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const context = canvas.getContext("2d");
        context.drawImage(
          img ,0, 0, canvas.width, canvas.height);
          const imageBase64 = canvas.toDataURL("image/jpeg", 0.65);
        resolve(imageBase64);
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

function Accueil() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.currentUser);
  const posts = useSelector((state) => state.posts.posts);
  const [postText, setPostText] = useState("");
  const [image, setImage] = useState(null);
  const [comments, setComments] = useState({});
  const [loadingPost, setLoadingPost] = useState(false);
  const [message, setMessage] = useState("");

  // Récupérer les publications depuis Firebase
  useEffect(() => {
    const postsQuery = query(
      collection(db, "posts"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      postsQuery,
      (snapshot) => {
        const postsData = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data()
        }));

        dispatch(setPosts(postsData));
      },
      (error) => {
        console.error("Posts error:", error);
        setMessage("Impossible de charger les publications.");
      }
    );

    return () => unsubscribe();
  }, [dispatch]);

  // Publier un post avec image
  const handleAddPost = async (e) => {
    e.preventDefault();

    if (!postText.trim() && !image) {
      setMessage("Please write something or choose an image.");
      return;
    }

    setLoadingPost(true);
    setMessage("");

    try {
      let imageURL = "";
      if (image) {
        if (!image.type.startsWith("image/")) {
          throw new Error("Please select a valid image.");
        }
        imageURL = await compressImage(image);
        if (imageURL.length > 700000) {
          throw new Error(
            "Image is too large. Please choose a smaller image."
          );
        }
      }
      await addDoc(collection(db, "posts"), {
        userId: user.uid,
        userName: user.name,
        text: postText.trim(),
        imageURL,
        likes: [],
        comments: [],
        createdAt: new Date()
      });
      setPostText("");
      setImage(null);
      const fileInput = document.getElementById("post-image");
      if (fileInput) fileInput.value = "";
      setMessage("Publication added successfully! 🍒");
    } catch (error) {
      console.error("Add post error:", error);
      setMessage(error.message || "Error while publishing.");
    } finally {
      setLoadingPost(false);
    }
  };
  // Like / Unlike
  const handleLike = async (post) => {
    try {
      const postRef = doc(db, "posts", post.id);
      const likes = post.likes || [];
      if (likes.includes(user.uid)) {
        await updateDoc(postRef, {
          likes: arrayRemove(user.uid)
        });
      } else {
        await updateDoc(postRef, {
          likes: arrayUnion(user.uid)
        });
      }
    } catch (error) {
      console.error("Like error:", error);
    }
  };
  // Ajouter un commentaire
  const handleAddComment = async (e, postId) => {
    e.preventDefault();
    const commentText = comments[postId] || "";
    if (!commentText.trim()) return;
    try {
      const postRef = doc(db, "posts", postId);
      const newComment = {
        id: `${Date.now()}-${user.uid}`,
        userId: user.uid,
        userName: user.name,
        text: commentText.trim(),
        createdAt: Date.now()
      };
      await updateDoc(postRef, {
        comments: arrayUnion(newComment)
      });
      setComments((previous) => ({
        ...previous,
        [postId]: ""
      }));
    } catch (error) {
      console.error("Comment error:", error);
    }
  };
  // Déconnexion
  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(clearUser());
      navigate("/auth");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };
  // Format date
  const formatDate = (date) => {
    if (!date) return "Just now";
    const value = date.toDate ? date.toDate() : new Date(date);
    return value.toLocaleString();
  };
  return (
    <div className="cherry-page">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="navbar-logo">
          <span className="logo-fruit">🍒</span>
          <span className="logo-name">Cherry</span>
        </div>
        <div className="navbar-user">
          <div className="welcome-user">
            <span className="welcome-label">
              Welcome back!
            </span>
            <span className="welcome-name">
              {user?.name} ✨
            </span>
          </div>
          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>
      {/* MAIN */}
      <main className="main-content">
        <div className="welcome-section">
          <h1>What's happening? 🍒</h1>
          <p>
            Share your moments with the Cherry community.
          </p>
        </div>
        {/* CREATE POST */}
        <section className="create-post">
          <h2>Create a post</h2>
          <form onSubmit={handleAddPost}>
            <textarea
              placeholder="What's on your mind?"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              rows="4"
            />
            <div className="post-form-bottom">
              <label
                htmlFor="post-image"
                className="image-label"
              >
                📷 Add image
              </label>
              <input
                id="post-image"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setImage(e.target.files[0] || null);
                }}
              />
              <button type="submit" disabled={loadingPost}>
                {loadingPost ? "Publishing..." : "Publish 🍒"}
              </button>
            </div>
            {image && (
              <p className="selected-image">
                Selected image: {image.name}
              </p>
            )}
          </form>
          {message && (
            <p className="post-message">{message}</p>
          )}
        </section>
        {/* POSTS */}
        <section className="posts-section">
          <h2>Latest posts</h2>
          {posts.length === 0 ? (
            <div className="empty-posts">
              <span>🍒</span>
              <p>
                No posts yet. Be the first to share something!
              </p>
            </div>
          ) : (
            posts.map((post) => {
              const postLikes = post.likes || [];
              const postComments = post.comments || [];
              const liked = postLikes.includes(user.uid);
              return (
                <article className="post-card" key={post.id}>
                  <div className="post-header">
                    <div className="user-avatar">
                      {(post.userName || "U")
                        .charAt(0)
                        .toUpperCase()}
                    </div>
                    <div className="post-user-info">
                      <strong>{post.userName}</strong>
                      <small>{formatDate(post.createdAt)}</small>
                    </div>
                  </div>
                  {post.text && (
                    <p className="post-text">{post.text}</p>
                  )}
                  {post.imageURL && (
                    <img
                      src={post.imageURL}
                      alt="Post"
                      className="post-image"/>
                  )}
                  <div className="post-actions">
                    <button
                      className={liked ? "liked" : ""}
                      onClick={() => handleLike(post)}>
                      {liked ? "❤️ Liked" : "🤍 Like"}
                      {" "}({postLikes.length})
                    </button>
                    <span>
                      💬 {postComments.length} Comments
                    </span>
                  </div>
                  {/* COMMENTS */}
                  <div className="comments-section">
                    {postComments.map((comment) => (
                      <div
                        className="comment-item"
                        key={comment.id}
                      >
                        <strong>{comment.userName}</strong>
                        <p>{comment.text}</p>
                      </div>
                    ))}
                    <form className="comment-form" onSubmit={(e) =>  handleAddComment(e, post.id)}>
                      <input type="text" placeholder="Write a comment..." value={comments[post.id] || ""}
                        onChange={(e) =>
                          setComments((previous) => ({
                            ...previous,
                            [post.id]: e.target.value
                          }))
                        }/>
                      <button type="submit">Send</button>
                    </form>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
      {/* FOOTER */}
      <footer className="cherry-footer">
        Made with ❤️ by Cherry 🍒
      </footer>
    </div>
  );
}
export default Accueil;