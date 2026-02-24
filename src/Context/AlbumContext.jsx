import { collection, getDoc, getDocs } from 'firebase/firestore'
import { createContext, React, useEffect, useState } from 'react'
import { __DB } from '../Backend/firebase'

export let AlbumContextAPI = createContext(null)

const AlbumContext = ({children}) => {

    let [allAlbums, setAllAlbums]=useState(null)

    let fetchAlbumData = async()=>{

        try {
           let AlbumDataCollectionRef = collection(__DB,"album_collection") 

            let AlbumDataFromDB = await getDocs(AlbumDataCollectionRef)

            let AllAlbumsFromDB = AlbumDataFromDB?.docs.map((doc)=>({
                id:doc.id,...doc?.data()
            }))
            setAllAlbums(AllAlbumsFromDB)
            console.log()
        } catch (error) {
            
        }
    }

    useEffect(()=>{
        fetchAlbumData()
    },[])

  return <AlbumContextAPI.Provider value={{allAlbums}}>
    {children}
  </AlbumContextAPI.Provider>
}

export default AlbumContext