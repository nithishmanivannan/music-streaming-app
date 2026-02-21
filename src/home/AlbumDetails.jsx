import React, { useContext } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AlbumContextAPI } from "../context/AlbumContext";

const AlbumDetails = () => {

  let {songs,
    setSongs,
    isPlaying,
    setIsPlaying,
    currentSongIndex,
    setCurrentSongIndex,}=useContext(AlbumContextAPI)

  let data = useLocation();
  let {
    state: { album },
  } = data;
  console.log(album);

  let handleClick=(index)=>{

    setSongs(album.songs)
    setCurrentSongIndex(index)
    if(currentSongIndex === index ){
      setIsPlaying(!isPlaying)

    }else {
      setIsPlaying(true)
    }
  }

//for displaying in 4:50 format 
const formatduration=(durationInSeconds)=>{
  let min=Math.floor((durationInSeconds/60))
  let sec=Math.floor((durationInSeconds%60))
  return `${min}:${sec.toString().padStart(2,'0')}`
}

  return (
    <section className="p-6">
      <article className="flex gap-8">
        <aside className="shrink-0">
         <NavLink to={album.albumPoster} > <img
            src={album.albumPoster}
            alt={album.albumTitle}
            className="h-[370px] rounded-lg w-[320px] "
          /></NavLink>
        </aside>
        <aside>

          <h1  className="text-3xl font-semibold">{album.albumTitle}</h1>
          <ul className=" mt-4 flex flex-col gap-3 text-lg">
            <li className="flex">
              <span className="w-[160px] "> Title</span>
              <span>: {album.albumTitle}</span>
            </li>

            <li className="flex">
              <span className="w-[160px] "> Number of tracks</span>
              <span>: {album.songs.length}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] ">Release date</span>
              <span>: {album.albumReleaseDate}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] ">Languages</span>
              <span>: {album.albumLanguages}</span>
            </li>
            <li className="flex">
              <span className="w-[160px] shrink-0 ">Description</span>
              <span>: {album.albumDescription}</span>
            </li>
          </ul>
        </aside>
      </article>
      <main className={`p-2 mt-4 bg-slate-950 rounded-lg ${currentSongIndex !== null && "mb-[120px]"}`}>
        <h3 className="px-4 text-2xl font-semibold  ">Song List</h3>
        <table className="mt-4 w-full text-left rounded-lg overflow-hidden">
          <thead className="bg-slate-800 uppercase w-full ">
            <tr >
              <th className="py-2 px-4 "></th>
              <th className="py-2 px-3">Track</th>
              <th className="py-2 px-3">Song Name</th>
              <th className="py-2 px-3">Singers</th>
              <th className="py-2 px-3">Director</th>
              <th className="py-2 px-3">Mood</th>
              <th className="py-2 px-3">Duration</th>
            </tr>
          </thead>
          <tbody className="w-full">
            {album.songs.map((song,index) => {



              return (
                <tr key={index} className="border-y-1 border-y-slate-900 bg-slate-800 hover:bg-slate-900" onClick={()=>handleClick(index)} >
                  <td className="py-2 text-center">{index + 1}</td>
                  <td className="py-2 text-center">
                    <img src={song.songThumbnailURL} alt={album.albumTitle}  className="w-[50px] h-[50px] rounded-lg " />
                  </td>
                  <td className="py-2 "> {song.songName}</td>
                  <td className="py-2 "> {song.songSingers}</td>
                  <td className="py-2 "> {song.songDirector}</td>
                  <td className="py-2 "> {song.songMood}</td>
                  <td className="py-2 text-center">{formatduration(song.songDuration)}</td>
                  {/* <td> {(song.songDuration/60).toString().slice(0,4)}</td> */}
                  {/* <td> {(song.songDuration / 60).toFixed(2)}</td> */}
                  </tr>
              );
            })}
          </tbody>
        </table>
      </main>
    </section>
  );
};

export default AlbumDetails;
