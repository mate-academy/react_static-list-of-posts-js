import './App.scss';

import postsFromServer from './api/posts.json';
import commentsFromServer from './api/comments.json';
import usersFromServer from './api/users.json';
import { PostList } from './components/PostList';

const getUserId = idUs => {
  return usersFromServer.find(elem => elem.id === idUs) || null;
};

const postsUs = postsFromServer.map(post => ({
  ...post,
  user: getUserId(post.userId),
}));

const getComments = idPos => {
  return commentsFromServer.filter(comment => comment.postId === idPos);
};

const postsComments = postsUs.map(post => ({
  ...post,
  comments: getComments(post.id),
}));

export const App = () => (
  <section className="App">
    <h1 className="App__title">Static list of posts</h1>
    <PostList posts={postsComments} />
  </section>
);
