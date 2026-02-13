import type { Album } from "../../types/typeDB"

interface AlbumCardProps {
  album: Album
}

export const AlbumCard = ({ album }: AlbumCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-5 max-w-xs min-w-[220px] text-center shadow-lg border border-blue-100 transition-transform duration-200 hover:-translate-y-2 hover:scale-105 hover:shadow-xl">
      {album.strAlbumThumb && (
        <img
          src={album.strAlbumThumb}
          alt={album.strAlbum}
          className="w-full max-w-[220px] aspect-square object-cover rounded-xl mb-3 shadow mx-auto block"
        />
      )}
      <h2 className="text-lg font-semibold mb-1 text-indigo-700">{album.strAlbum}</h2>
      <p className="text-sm text-gray-600">Genere: {album.strGenre}</p>
      <p className="text-sm text-gray-600">Mood: {album.strMood}</p>
      <p className="text-sm text-gray-600">Anno: {album.intYearReleased}</p>
    </div>
  )
}
