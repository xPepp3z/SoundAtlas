import { useEffect, useState } from "react"
import { searchArtistFetch } from "../../models/searchArtistFetch"
import { searchAlbumFetch } from "../../models/searchAlbumFetch"
import type { Artist, Album } from "../../types/typeDB"
import { ArtistCard } from "../../components/ArtistCard/artistCard"
import { AlbumCard } from "../../components/AlbumCard/albumCard"


export const Home = () => {
  const [name, setName] = useState("")
  const [artists, setArtists] = useState<Artist[]>([])
  const [albums, setAlbums] = useState<Album[]>([])


  useEffect(() => {
    const fetchData = async () => {
      if (!name) {
        setArtists([])
        setAlbums([])
        return
      }
      try {
        const resArtist = await searchArtistFetch(name)
        setArtists(resArtist.artists || [])
        const resAlbum = await searchAlbumFetch(name)
        if ("album" in resAlbum && resAlbum.album) setAlbums(resAlbum.album)
        else setAlbums([])
      } catch (error) {
        console.error(error)
      }
    }
    fetchData()
  }, [name])


return (
  <div className="min-h-screen bg-gradient-to-br from-white via-slate-100 to-blue-50 text-gray-900 dark:from-slate-900 dark:via-gray-900 dark:to-black dark:text-white">

    {/* Navbar */}
    <nav className="flex items-center px-8 py-4 backdrop-blur-md bg-white/80 border-b border-slate-200 sticky top-0 z-50 dark:bg-gray-900/80 dark:border-gray-800">
      {/* Logo */}
      <div className="flex items-center gap-2 text-2xl font-bold tracking-wide flex-shrink-0">
        <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent dark:from-indigo-300 dark:to-purple-400">
          SoundAtlas
        </span>
      </div>
      <div className="flex-1" />
      {/* Search */}
      <form className="w-1/3 flex justify-end">
        <input
          type="text"
          placeholder="Cerca artista..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full max-w-xs px-4 py-2 rounded-xl bg-white border border-slate-300 
                     focus:outline-none focus:ring-2 focus:ring-indigo-400 
                     transition-all duration-300
                     dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-400"
        />
      </form>

    </nav>

    {/* Welcome */}
    {!name && artists.length === 0 && albums.length === 0 && (
      <div className="flex items-center justify-center mt-32">
        <p className="text-gray-500 text-lg dark:text-gray-300">
          Prova a cercare un artista.
        </p>
      </div>
    )}

    {/* Artists Section */}
    {artists.length > 0 && (
      <section className="px-10 mt-12">
        <h2 className="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-300">
          Artisti
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {artists.map((artist) => (
            <ArtistCard key={artist.idArtist} artist={artist} />
          ))}
        </div>
      </section>
    )}

    {name && artists.length === 0 && (
      <p className="text-center text-gray-400 mt-10 dark:text-gray-500">
        Artista non trovato
      </p>
    )}

    {/* Albums Section */}
    {albums.length > 0 && (
      <section className="px-10 mt-16 pb-16">
        <h2 className="text-2xl font-semibold mb-6 text-purple-600 dark:text-purple-300">
          Album correlati
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {albums.map((album) => (
            <AlbumCard key={album.idAlbum} album={album} />
          ))}
        </div>
      </section>
    )}

    {name && albums.length === 0 && (
      <p className="text-center text-gray-400 mt-10 dark:text-gray-500">
        Album correlati non trovati
      </p>
    )}
  </div>
)
}