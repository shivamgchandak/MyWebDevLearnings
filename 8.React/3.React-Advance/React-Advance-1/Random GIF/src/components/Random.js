import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Spinner from './Spinner';

const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;
const Random = () => {

    const [gif, setGif] = useState('');
    const[loading,setLoading] = useState('false');

    async function fetchData(){
        setLoading(true);
        const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
        const {data} = await axios.get(url);
        const imageSourse = data.data.images.downsized_large.url;
        setGif(imageSourse);
        console.log(imageSourse);
        setLoading(false);
    }

    useEffect ( () => {
        fetchData();
    },[])

    function clickHandler(){
        fetchData();
    }

  return (

    <div className='w-1/2 bg-green-400 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[20px]'>

        <h1 className='text-2xl mt-[15px] underline uppercase font-bold'>A Random Gif</h1>

        {
            loading ? (<Spinner />) : (<img src={gif} alt='' width="450"/>)
        }

        <button onClick={clickHandler}
        className='w-10/12 bg-green-600 py-2 rounded-lg  mb-[20px] hover:bg-green-700'>
            <p className='text-extrabold text-white text-2xl'>Generate</p>
        </button>
      
    </div>
  )
}

export default Random
