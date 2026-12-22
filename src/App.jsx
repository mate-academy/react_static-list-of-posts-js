import './App.scss';

import postsFromServer from './api/posts.json';
import commentsFromServer from './api/comments.json';
import usersFromServer from './api/users.json';
import { PostList } from './components/PostList/PostList';

const getUserById = id => {
  return usersFromServer.find(user => id === user.id) || null;
};

const getCommentsByPost = post => {
  return commentsFromServer.filter(comment => post.id === comment.postId);
};

const posts = () => {
  return postsFromServer.map(post => {
    return {
      ...post,
      user: getUserById(post.userId),
      comments: getCommentsByPost(post),
    };
  });
};

export const App = () => (
  <section className="App">
    <h1 className="App__title">Static list of posts</h1>
    <PostList posts={posts()} />
  </section>
);
