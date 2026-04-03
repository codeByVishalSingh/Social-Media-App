import {  createContext, useReducer } from "react";

export const PostList = createContext({
    postList: [],
    addPost: ()=>{},
    deletePost: ()=>{},
});


const PostListReducer = (currentPostList,action) =>{
    let newPostList = currentPostList;

    if(action.type === 'DELETE_POST'){
        newPostList = currentPostList.filter(
            post => post.id !== action.payload.postId)
        
    }
   return newPostList;
};
const PostListProvider = ({children})=>{

    const [postList, dipatchPostList] = useReducer(PostListReducer,DEFAULT_POST_LIST);
    const addPost =() =>{

    }
    const deletePost = (postId)=>{
        dipatchPostList({
            type:"DELETE_POST",
            payload: {
                postId,
            },
        });

    };
    return(
        <PostList.Provider value={
            {
            postList, addPost,deletePost
        }

        } >{children}</PostList.Provider>
    )
 }

   const DEFAULT_POST_LIST = [
    {
        id: "1",
        title: "new vcations",
        body:"This is my new post ",
        reactions:"5",
        userId: "user-1",
        tags:["NewPost","NewPhoto"],
    },

     {
        id: "2",
        title: "Goa",
        body:"Going to Goa ",
        reactions:"50",
        userId: "user-2",
        tags:["NewLook", "Instagram"],
    }
   ] 
  

export default PostListProvider;