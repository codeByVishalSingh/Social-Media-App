import {  createContext, useReducer,useState ,useEffect} from "react";

export const PostList = createContext({
    postList: [],
    addPost: ()=>{},
    fetching: false,
    deletePost: ()=>{},
});


const PostListReducer = (currPostList,action) =>{
    let newPostList = currPostList;

    if(action.type === 'DELETE_POST'){
        newPostList = currPostList.filter(
            post => post.id !== action.payload.postId)
        
    }
      else if (action.type === "ADD_INITAIL_POSTS"){
        newPostList = action.payload.posts;
    }

    else if (action.type === "ADD_POST"){
        newPostList= [action.payload,  ...currPostList];
    }
   return newPostList;
};
const PostListProvider = ({children})=>{

    const [postList, dipatchPostList] = useReducer(PostListReducer,[]);
     const [fetching ,setFetching] = useState(false)


    const addPost =(post) =>{
        dipatchPostList({
            type:"ADD_POST",
            payload: 
                post,            
        })

    }


       const addInitailPosts =(posts) =>{
        dipatchPostList({
            type:"ADD_INITAIL_POSTS",
            payload: {
                       
            posts,
    },
            
        })

    }
    const deletePost = (postId)=>{
        dipatchPostList({
            type:"DELETE_POST",
            payload: {
                postId,
            },
        });
    };


     useEffect(()=>{
    setFetching(true)
      fetch("https://dummyjson.com/posts")
         .then((res)=> res.json())
         .then(data =>{
          addInitailPosts(data.posts);
          setFetching(false)
         });
  },[])

    return(
        <PostList.Provider value={
            {
            postList,addPost, fetching, deletePost
        }

        } >{children}</PostList.Provider>
    )
 }

   
  

export default PostListProvider;