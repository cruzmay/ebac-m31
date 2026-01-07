import type { ArtistAlbumItem } from "../interfaces/Album"

export const addAlbum = (album: ArtistAlbumItem) => {
    return {
        type: 'ADD_ALBUM',
        payload: album,
    }
}

export const removeAlbum = (album: ArtistAlbumItem) => {
    return {
        type: 'REMOVE_ALBUM',
        payload: album.idAlbum,
    }
}