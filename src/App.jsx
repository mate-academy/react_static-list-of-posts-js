import './App.scss';

import postsFromServer from './api/posts.json';
import commentsFromServer from './api/comments.json';
import usersFromServer from './api/users.json';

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

const UserInfo = ({ post }) => (
  <p>
    {`Posted by `}
    <a className="UserInfo" href={`mailto:${post.user.email}`}>
      {post.user.name}
    </a>
  </p>
);
const CommentInfo = ({ comment }) => (
  <div className="CommentInfo">
    <div className="CommentInfo__title">
      <strong className="CommentInfo__name">{comment.name}</strong>
      {' by '}
      <a className="CommentInfo__email" href={`mailto:${comment.email}`}>
        {comment.email}
      </a>
    </div>
    <div className="CommentInfo__body">{comment.body}</div>
  </div>
);

const CommentList = ({ comments }) => {
  if (comments.length === 0) {
    return (
      <>
        <hr />
        <b data-cy="NoCommentsMessage">No comments yet</b>
      </>
    );
  }

  return (
    <div className="CommentList">
      {comments.map(comment => (
        <CommentInfo key={comment.id} comment={comment} />
      ))}
    </div>
  );
};

const PostInfo = ({ post }) => (
  <div className="PostInfo">
    <div className="PostInfo__header">
      <h3 className="PostInfo__title">{post.title}</h3>
      {post.user && <UserInfo post={post} />}
    </div>
    <p className="PostInfo__body">{post.body}</p>
    <CommentList comments={post.comments} />
  </div>
);

const PostList = ({ posts }) => (
  <div className="PostList">
    {posts.map(post => (
      <PostInfo key={post.id} post={post} />
    ))}
  </div>
);

export const App = () => (
  <section className="App">
    <h1 className="App__title">Static list of posts</h1>
    <PostList posts={postsComments} />
  </section>
);
