import axios from "axios"
import type { RootArtist } from "../types/typeDB"

export const searchArtistFetch = async (name: string)=> {
    try {
        const res = await axios.get<RootArtist>(`https://www.theaudiodb.com/api/v1/json/123/search.php?s=${name}`)


        return res.data
    } catch (error) {
        console.error("Error fetching artist data:", error)
        return { artists: [] }
    }
}
