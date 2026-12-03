import './App.scss';

import postsFromServer from './api/posts.json';
import commentsFromServer from './api/comments.json';
import usersFromServer from './api/users.json';
import { PostList } from './components/PostList/PostList';
import { AppTitle } from './components/AppTitle/AppTitle';

function prepareData() {
  const posts = postsFromServer.map(post => ({
    ...post,
    user: usersFromServer.find(user => user.id === post.userId),
    comments: commentsFromServer.filter(comment => comment.postId === post.id),
  }));

  return posts;
}

export const App = () => (
  <section className="App">
    <AppTitle />
    <PostList posts={prepareData()} />
  </section>
);
