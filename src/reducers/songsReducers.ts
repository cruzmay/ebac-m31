import type { ArtistAlbumItem } from "../interfaces";

export interface SongsState {
    Albums: ArtistAlbumItem[];
}

const initialState: SongsState = {
    Albums: [],
}


interface AddAlbumAction {
    type: 'ADD_ALBUM';
    payload: ArtistAlbumItem;
}

interface RemoveAlbumAction {
    type: 'REMOVE_ALBUM';
    payload: string;
}

type SongsAction = AddAlbumAction | RemoveAlbumAction;

export const songsReducer = (state = initialState, action: SongsAction) => {
    switch (action.type) {
        case 'ADD_ALBUM':
            if(state.Albums.find((album: ArtistAlbumItem) => album.idAlbum === action.payload.idAlbum)) {
                return state;
            }
            return {
                ...state,
                Albums: [...state.Albums, action.payload],
            }
        case 'REMOVE_ALBUM':
            return {
                ...state,
                Albums: state.Albums.filter((album: ArtistAlbumItem) => album.idAlbum !== action.payload),
            }
        default:
            return state;
    }
}