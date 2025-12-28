import { createContext, useReducer,useEffect,useState } from "react";

 export const PostList =createContext({
postList :[],
fetching:false,
addPost:()=>{},
deletePost:()=>{}

});


const postListReducer =(CurrPostList , action)=>{
  let newPostList = CurrPostList;
  if (action.type === "DELETE_POST") {
    newPostList = CurrPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  }
  

   else if (action.type === "ADD_NEW_POSTS") {
     newPostList = action.payload.posts;

   } else if (action.type === "ADD_POST") {
     newPostList = [action.payload, ...CurrPostList];
   }
 

  return newPostList;
}


const PostListProvider =({children})=>{
  const [postList, dispatchPostlist] = useReducer(postListReducer, []);
   const [fetching, setFetching] = useState(false);

   useEffect(() => {
     setFetching(true);
     const controller = new AbortController();
     const signal = controller.signal;
     fetch("https://dummyjson.com/posts", { signal })
       .then((res) => res.json())
       .then((data) => {
         addNewPosts(data.posts);
         setFetching(false);
       });
     return () => {
       console.log("cleaning up UseEffect");
       controller.abort();
     };
   }, []);




const addPost = (post) => {
  dispatchPostlist({
    type: "ADD_POST",
    payload:post,
  });
 

};


const deletePost = (postId) => {
dispatchPostlist({
  type: "DELETE_POST",
  payload: { postId},
});
}

const addNewPosts = (posts) => {
  dispatchPostlist({
    type: "ADD_NEW_POSTS",
    payload: {
     posts
    },
  });
};

return (
  <PostList.Provider
    value={{ postList, fetching, addPost, deletePost }}
  >
    {" "}
    {children}
  </PostList.Provider>
);

}


export default PostListProvider;;