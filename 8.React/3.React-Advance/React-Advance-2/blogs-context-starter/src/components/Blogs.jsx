import React, { useContext } from 'react'
import {AppContext} from "../context/AppContext";
import Spinner from './Spinner';
import "./Blogs.css";
import BlogDetails from './BlogDetails';

const Blogs = () => {

  const {posts,loading} = useContext(AppContext);

  return (
    <div className='w-11/12 max-w-[650px] py-8 flex flex-col gap-y-9 mt-[65px] mb-[60px]'>
      {
        loading ? 
        
        (<Spinner />): 
        
        (

          posts.length === 0 ? 

          (<div><p>No Post Found</p></div>) : 

          (posts.map((post) => (
            <BlogDetails key={post.id} post={post}/>
          )))

        )
      }
    </div>
  );
}

export default Blogs
// {} => use kia tho return use krna hai 
// () => use kia tho return nhi krna hai