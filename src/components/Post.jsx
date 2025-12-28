import React, { useContext } from "react";
import { RiDeleteBin7Fill } from "react-icons/ri";
import {PostList} from "../store/post-list-store";
import "../Routes/app.css";

const Post = ({ post }) => {

  const {deletePost}=useContext(PostList)
  return (
    <>
      <div
        className="card card-post"
        style={{ width: "30rem", margin: "20px 50px" }}
      >
        <div className="card-body">
          <h5 className="card-title">
            {post.title}{" "}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}
            >
              <RiDeleteBin7Fill />

              <span className="visually-hidden">unread messages</span>
            </span>
          </h5>
          <p className="card-text">{post.body}</p>

          <p className="card-text">{post.userId}</p>

          {post.tags.map((tags) => (
            <span key={tags} className="badge text-bg-primary tags ">
              {" "}
              {tags}
            </span>
          ))}
          <div className="alert alert-success reactions" role="alert">
            This post has reacted by {post.reaction}
          </div>
        </div>
      </div>
    </>
  );
};

export default Post;
