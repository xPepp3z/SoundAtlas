import axios from "axios"
import type { RootAlbum } from "../types/typeDB"

export const searchAlbumFetch = async (name: string)=> {
    try {
        const resAlbum = await axios.get<RootAlbum>(`https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=${name}`)

        return  resAlbum.data
    } catch (error) {
        console.error("Error fetching artist data:", error)
        return { artists: [] }
    }
}
