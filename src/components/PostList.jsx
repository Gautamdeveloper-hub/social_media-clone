import React, { useContext } from 'react'
import Post from './Post'
import "../Routes/app.css";
import {PostList as postListData}  from "../store/post-list-store"
import WelcomeMessages from './WelcomeMessages';
import Loading from './Loading';

const PostList = () => {
 const {postList,fetching } = useContext(postListData);




  return (
    <>
      {fetching && <Loading />}
      {!fetching && postList.length === 0 && <WelcomeMessages />}
      {!fetching && postList.map((post) => <Post key={post.id} post={post} />)}
    </>
  );
}

export default PostList;
