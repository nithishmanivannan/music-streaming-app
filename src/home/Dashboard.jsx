import React, { useContext } from "react";
import { AlbumContextAPI } from "../context/AlbumContext";
import Spinner from "../helpers/Spinner";
import { NavLink } from "react-router-dom";

const Dashboard = () => {
  let { albums, isLoading } = useContext(AlbumContextAPI);
  console.log(albums);

  return (
    <div className="p-8 w-[80%] ">
      <h2 className="text-3xl font-semibold">Albums</h2>
      <section className="mt-4 flex gap-8 overflow-x-auto scrollbar-hide ">
        {albums.map((album) => {
          return (
            <NavLink
            to="album-details"
            state={{album}}
              key={album.albumId}
              className="p-4 bg-slate-800 rounded-lg shrink-0"
            >
              <img
                src={album.albumPoster}
                alt="img"
                className="w-[210px] h-[245px]  rounded-lg  hover:scale-95 transition-all duration-600 "
              />
              <h3 className="mt-2 text-xl text-center font-semibold">
                {album.albumTitle}
              </h3>
            </NavLink>
          );
        })}
      </section>
      {isLoading && <Spinner />}
    </div>
  );
};

export default Dashboard;
