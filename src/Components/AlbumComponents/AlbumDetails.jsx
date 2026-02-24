import React, { useContext } from 'react'
import CustomAudioPlayer from 'react-pro-audio-player';
import { useLocation } from 'react-router-dom'
import { AudioPlayerContextAPI } from '../../Context/AudioPlayerContext';

const AlbumDetails = () => {

    let {songs,setSongs,isPlaying,setIsPlaying,currentSongIndex,setCurrentSongIndex}=useContext(AudioPlayerContextAPI)

    let data=useLocation();
   
    let Album=data?.state;
    console.log(Album);
    

  return <>
    <section className='h-full w-full'>
        <article className='h-full w-full'>
           <header>
           <header className='h-[370px] w-full bg-slate-800 rounded-md flex p-6 gap-6'>
                <aside className='w-[30%]'>
                    <picture>
                        <img src={Album?.albumPoster} alt="" className='h-[280px] rounded-sm' />
                    </picture>
                </aside>
                <aside className='flex flex-col gap-2 '>
                    <h1 className='text-[24px] font-thin'>{Album?.albumTitle}</h1>
                <p className='flex gap-2 items-center'><span>No Of Tracks</span>
                <span className='bg-blue-600 py-1 px-4 rounded-md'>{Album?.AllSongs?.length}</span></p>
                <p className='flex gap-2 items-center'><span>Languages:</span>
                <span>{Album?.albumLanguage}</span></p>
                <p className='flex gap-2 items-center'><span>Album Release Date</span>
                <span>{Album?.albumReleaseDate}</span></p>
                <div className='flex gap-2'>
                    <span>Description :</span>
                    <p className='w-[60%]'>{Album?.albumDescription}</p>
                </div>
                </aside>
            </header>
           </header>
           <main>
           <table className='w-full mt-20'>
                    <thead className='bg-slate-700'>
                        <tr>
                            <th className='px-2'></th>
                            <th className='px-1 py-2'></th>
                            <th className='px-1 py-2'>song name</th>
                            <th className='px-1 py-2'>singers</th>
                            <th className='px-1 py-2'>Music director</th>
                            <th className='px-1 py-2'>Mood</th>
                            <th className='px-1 py-2'>Duration</th>
                        </tr>
                    </thead>

                    <tbody>
                        {Album?.AllSongs?.map((song, index)=>{
                            return(
                                <tr className='bg-slate-800' onClick={()=>{
                                    setSongs(Album?.AllSongs); setCurrentSongIndex(index);
                                    setIsPlaying(!isPlaying)
                                }} >
                                    <td className='py-1 text-center'>{index+1}</td>
                                    <td className='py-2 pl-6 w-[90px]'><img src={song?.songThumbnail} className='h-[60px] w-[70px] rounded-sm' alt="" /></td>
                                    <td className='py-1 pl-4 text-center'>{song?.songName}</td>
                                    <th className='py-1 text-center'>{song?.songSinger}</th>
                                    <td className='py-1 text-center'>{song?.songMusicDirector}</td>
                                    <td className='py-1 text-center '>{song?.songMood}</td>
                                    <td className='py-1 pl-2 text-center'>{Math.floor((song?.songDuration)/60)}mins {Math.floor((song?.songDuration)%60)} secs</td>
                                </tr>
                            )
                        })}
                    </tbody>

                </table>
           </main>
        </article>
        
    </section>
  </>
}

export default AlbumDetails