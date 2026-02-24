import React, { useState } from 'react'
import toast from 'react-hot-toast';
import Spinner from '../Utilities/Spinner';
import { addDoc, collection } from 'firebase/firestore';
import { __DB } from '../Backend/firebase';

const CreateAlbum = () => {

  let initialAlbumState = {
    albumTitle: "",
    albumPoster: "",
    albumReleaseDate: "",
    albumLanguage: "",
    albumDescription: ""
  }

  let initialSongState = {
    songName: "",
    songUrl: "",
    songThumbnail: "",
    songSinger:"",
    songMood: "",
    songMusicDirector: ""
  }

  let [albumState, setAlbumState] = useState(initialAlbumState);

  //for multiple song pass initialsong... inside the array
  let [songState, setSongState] = useState([initialSongState]);
  let [isLoading, setIsLoading] = useState(false);
  let [albumThumbnailPoster, setAlbumThumbnailPoster]=useState(null)
  let { albumTitle, albumPoster, albumReleaseDate, albumLanguage, albumDescription } = albumState;

  // handling album 
  let handleAlbumPoster = (e)=>{
    let file = e.target.files[0];
    if(file){
      setAlbumThumbnailPoster(file)
    }
  }

  // Handling input change in album form
  let handleAlbumInputChange =(e)=>{
  let {name,value}=e.target;

    setAlbumState({
      ...albumState, [name]:value
    })
  }

    //   add section for song
    let addSongSection = () =>{
        setSongState([
            ...songState,{
                songName: "",
                songUrl: "",
                songThumbnail: "",
                songSinger:"",
                songMood: "",
                songMusicDirector: ""
            }
        ])
    }

    // Remove song section
    let removeSongSection = (index,e) =>{
        e.preventDefault();

        if(index>0)
        {
            setSongState(songState.filter((ele,ind)=>{
                return ind!=index;
            }))
        }
    }
    // handling song input 

    let handleSongsInputChange = (index , e)=>{
        let {name , value} = e.target;

        let updatedState = [...songState];
        updatedState[index][name]=value;

        setSongState(updatedState);
    }
    //handle file of songs
    let handleSongsFilesInput = (index,inpName,e)=>{
        let updatedSongs = [...songState];

        updatedSongs[index][inpName]=e.target.files[0];

        setSongState(updatedSongs);
    }


  // form submit method
  let handleFormSubmit =async (e) => {
    e.preventDefault();
    try
    {
        setIsLoading(true);
        
        let AlbumPosterFormData = new FormData();
        AlbumPosterFormData.append("file",albumThumbnailPoster);
        AlbumPosterFormData.append("upload_preset", "tech_haven_music_462");
        AlbumPosterFormData.append("cloud_name" , "dec6zwz5x");
        
        let cloudinaryResponse = fetch("https://api.cloudinary.com/v1_1/dec6zwz5x/image/upload",{
			      method:"POST",
			      body:AlbumPosterFormData
		    });

		let AlbumPosterFormDB = await (await cloudinaryResponse).json();
        // console.log(AlbumPosterFormDB);
        
        // let payLoad= {...albumState,albumPoster:AlbumPosterFormDB?.url}
        // console.log(payLoad);
        
        let songsUrl = songState.map(async (song,index)=>{
          let songThumbnailFormData = new FormData();

          songThumbnailFormData.append("file",song?.songThumbnail)
          songThumbnailFormData.append("upload_preset", "tech_haven_music_462");
          songThumbnailFormData.append("cloud_name" , "dec6zwz5x");
          
          // ? songstate iterating ends here

          let cloudinaryResponseOfsongThumbnailData = fetch("https://api.cloudinary.com/v1_1/dec6zwz5x/upload",{
			      method:"POST",
			      body:songThumbnailFormData
		      });

          let SongPosterUrlFormDB = await (await cloudinaryResponseOfsongThumbnailData).json();
          
          let songURLFormData = new FormData();

          songURLFormData.append("file",song?.songUrl)
          songURLFormData.append("upload_preset", "tech_haven_music_462");
          songURLFormData.append("cloud_name" , "dec6zwz5x");
          
          

          let cloudinaryResponseOfsongURLData = fetch("https://api.cloudinary.com/v1_1/dec6zwz5x/upload",{
			      method:"POST",
			      body:songURLFormData
		      });

          let SongMP3UrlFormDB = await (await cloudinaryResponseOfsongURLData).json();

          

          // console.log("Song MP3 url ",SongMP3UrlFormDB);
          // console.log("SongPoster url ",SongPosterUrlFormDB);

          return({...song , songThumbnail:SongPosterUrlFormDB?.url,songUrl: SongMP3UrlFormDB?.url,songDuration:SongMP3UrlFormDB?.duration})

          // ? songstate iterating ends here

        })

        let SongsDataFromCloudinaryResponse = await Promise.all(songsUrl)

        // console.log("Album poster",AlbumPosterFormDB?.url)
        let payLoad ={...albumState,albumPoster:AlbumPosterFormDB?.url,AllSongs : [...SongsDataFromCloudinaryResponse]}
        console.log(payLoad);

        let album_collection_ref = collection(__DB,"album_collection")

        let albumDataFromDB = await addDoc(album_collection_ref,payLoad)
        toast.success("Data sent successfully to the DataBase")
        
    }
    catch(error)
    {
        toast.error(error.message)
        // console.log(error.message);
        
    }
    finally
    {
        setIsLoading(false);
    }
    
  }

  return (
    <section className='h-full w-full flex justify-center '>
      <article className='min-h-[400px] w-[70%] bg-slate-800 rounded-md mt-12 pt-4 px-8'>
        <header><h1 className='text-[24px] font-semibold text-center'>Create Album</h1></header>
        <hr className='my-2' />
        {/* form staring */}
        <main>
          {/* album from starting */}
          <header className='my-4'>
            <h1 className='text-[20px] font-semibold'>Album Details</h1>
          </header>
          <article>
            <form action="" onSubmit={handleFormSubmit}>
              {/* album starts */}
              <header className='flex flex-wrap justify-between gap-y-4'>

                {/* first row album */}
                <div className='flex flex-col gap-2 w-[48%]'>
                  <label htmlFor="albumTitle">Album Title : </label>
                  <input type='text' value={albumTitle} onChange={handleAlbumInputChange} placeholder='Enter Album Title' name='albumTitle' className='outline-none py-2 px-2 border rounded-md' />
                </div>
                <div className='flex flex-col gap-2 w-[48%]'>
                  <label htmlFor="albumPoster">Album Poster : </label>
                  <input type='file' onChange={handleAlbumPoster} name='albumPoster' className='outline-none py-2 px-2 border rounded-md file:bg-blue-600 file:px-1 file:rounded-sm' />
                </div>

                {/* second row album */}
                <div className='flex flex-col gap-2 w-[48%]'>
                  <label htmlFor="albumReleaseDate ">Album Release date : </label>
                  <input type='date' value={albumReleaseDate} onChange={handleAlbumInputChange} name='albumReleaseDate' className='outline-none py-2 px-2 border rounded-md' />
                </div>
                <div className='flex flex-col gap-2 w-[48%]'>
                  <label htmlFor="albumLanguage">Languages : </label>
                  <input type='text' value={albumLanguage} onChange={handleAlbumInputChange} name='albumLanguage' placeholder='Enter Languages' className='outline-none py-2 px-2 border rounded-md' />
                </div>

                {/* third row album */}
                <div className='flex flex-col gap-2 w-[100%]'>
                  <label htmlFor="albumDescription ">Album Description : </label>
                  <textarea value={albumDescription} onChange={handleAlbumInputChange} name="albumDescription" className='py-2 px-2 border rounded-md' placeholder='Enter the Description'/>
                </div>

            </header>
            {/* album ends */}

                {/* songs form starts */}
            <main className='py-4 '>
                <header><h1 className='text-[20px] font-semibold'>Songs Section</h1></header>
                {/* iterating songs */}
                {songState?.map((song,index)=>{
                    return <section className='bg-slate-700 w-full min-h-[250px] rounded-md my-4 py-2 px-6'>
                        <header><h1 className='text-[18px] font-semibold text-center'>Song {index+1}</h1></header>
                        {/* song section */}
                        <main className='flex justify-between flex-wrap gap-y-4'>
                            {/* first row song */}
                            <div className='flex flex-col gap-2 w-[32%]'>
                                    <label htmlFor="songName">Song Name</label>
                                    <input type='text' value={song?.songName} onChange={(e)=>handleSongsInputChange(index,e)} placeholder='Enter Song Name' name='songName' className='outline-none py-2 px-2 border rounded-md' />
                                </div>
                                <div className='flex flex-col gap-2 w-[32%]'>
                                    <label htmlFor="songUrl">song Url : </label>
                                    <input type='file' onChange={(e)=>handleSongsFilesInput(index,"songUrl",e)} name='songUrl' className='outline-none py-2 px-2 border rounded-md file:bg-blue-600 file:px-1 file:rounded-sm' />
                                </div>
                                <div className='flex flex-col gap-2 w-[32%]'>
                                    <label htmlFor="songThumbnail">Song Thumbnail : </label>
                                    <input type='file' onChange={(e)=>handleSongsFilesInput(index,"songThumbnail",e)} name='songThumbnail' className='outline-none py-2 px-2 border rounded-md file:bg-blue-600 file:px-1 file:rounded-sm' />
                                </div>

                                {/* second row song */}
                                <div className='flex flex-col gap-2 w-[32%]'>
                                    <label htmlFor="songSinger">Song Singers : </label>
                                    <input type='text' value={song?.songSinger} onChange={(e)=>handleSongsInputChange(index,e)} name='songSinger' placeholder='Enter Singer Name' className='outline-none py-2 px-2 border rounded-md' />
                                </div>
                                <div className='flex flex-col gap-2 w-[32%]'>
                                    <label htmlFor="songMood">Song Mood : </label>
                                    <input type='text' value={song?.songMood} onChange={(e)=>handleSongsInputChange(index,e)} name='songMood'placeholder='Enter Song Mood' className='outline-none py-2 px-2 border rounded-md' />
                                </div>
                                <div className='flex flex-col gap-2 w-[32%]'>
                                    <label htmlFor="songMusicDirector">Song Music Director : </label>
                                    <input type='text' value={song?.songMusicDirector} onChange={(e)=>handleSongsInputChange(index,e)} name='songMusicDirector' placeholder='Enter Music Director Name' className='outline-none py-2 px-2 border rounded-md' />
                                </div>
                            </main>
                            <footer className='flex justify-between py-6'>
                                    <button onClick={(e)=>removeSongSection(index,e)} className='py-2 px-4 bg-red-600 rounded-md'>Remove Section</button>
                                    {index==songState.length-1 && <button onClick={addSongSection} className='py-2 px-4 bg-blue-600 rounded-md'>Add Section</button>}
                            </footer>
                        </section>
                    })}


                    <section>


                    </section>
                </main>
                {/* songs form end */}
                {/* Submit path starts */}
                <footer>
                    <button className='bg-blue-600 hover:bg-blue-800 w-[100%] py-2 rounded-md'>Submit</button>
                </footer>
                {/* Submit path starts */}
            </form>
          </article>
          {/* album from ending */}
        </main>
        {/* form ending */}
      </article>
      {isLoading && <Spinner/>}
    </section>
  )
}

export default CreateAlbum