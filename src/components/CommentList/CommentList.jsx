import { CommentInfo } from "../CommentInfo/CommentInfo";
import './CommentList.scss';

export const CommentList = ({ comments }) => (
  <div className="CommentList">
    {comments.map(commentDaVez => (
      <CommentInfo comment={commentDaVez} key={commentDaVez.id}/>
    ))}
  </div>
);
