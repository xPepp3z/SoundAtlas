import type { Artist } from "../../types/typeDB"

interface ArtistCardProps {
  artist: Artist
}

export const ArtistCard = ({ artist }: ArtistCardProps) => {
  return (
    <div className="bg-white rounded-2xl p-5 max-w-xs min-w-[220px] text-center shadow-lg border border-blue-100 transition-transform duration-200 hover:-translate-y-2 hover:scale-105 hover:shadow-xl">
      {artist.strArtistThumb && (
        <img
          src={artist.strArtistThumb}
          alt={artist.strArtist}
          className="w-full max-w-[220px] aspect-square object-cover rounded-xl mb-3 shadow mx-auto block"
        />
      )}
      <h2 className="text-lg font-semibold mb-1 text-indigo-700">{artist.strArtist}</h2>
      <p className="text-sm text-gray-600">Genere: {artist.strGenre}</p>
      <p className="text-sm text-gray-600">Membri: {artist.intMembers}</p>
      <p className="text-sm text-gray-600">Mood: {artist.strMood}</p>
      <p className="text-sm text-gray-600">Anno di formazione: {artist.intFormedYear}</p>
    </div>
  )
}
