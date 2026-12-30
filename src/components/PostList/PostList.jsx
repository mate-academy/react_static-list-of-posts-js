import { PostInfo } from "../PostInfo/PostInfo";

export const PostList = ({ posts }) => (
  <div className="PostList">
    {posts.map(postDaVez => (
      <PostInfo post={postDaVez} key={postDaVez.id}/>
    ))}
  </div>
);
