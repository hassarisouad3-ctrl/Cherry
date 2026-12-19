import { createSlice } from "@reduxjs/toolkit";

const postsSlice = createSlice({
  name: "posts",

  initialState: {
    posts: [],
  },

  reducers: {
    setPosts: (state, action) => {
      state.posts = action.payload;
    },

    addPost: (state, action) => {
      state.posts.unshift(action.payload);
    },

    deletePost: (state, action) => {
      state.posts = state.posts.filter(
        (post) => post.id !== action.payload
      );
    },

    toggleLike: (state, action) => {
      const post = state.posts.find(
        (post) => post.id === action.payload
      );

      if (post) {
        post.liked = !post.liked;
      }
    },

    addComment: (state, action) => {
      const post = state.posts.find(
        (post) => post.id === action.payload.postId
      );

      if (post) {
        post.comments.push(action.payload.comment);
      }
    },
  },
});

export const {
  setPosts,
  addPost,
  deletePost,
  toggleLike,
  addComment,
} = postsSlice.actions;

export default postsSlice.reducer;
