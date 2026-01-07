import { useDispatch } from "react-redux";
import type { ArtistAlbumItem } from "../../interfaces/Album";
import { AddAlbumButton, AlbumInfo, AlbumTitle, RemoveAlbumButton, StyledArticle, StyledImage, StyledLink } from "./styles";
import { addAlbum, removeAlbum } from "../../actions";
import { useNavigate } from "react-router";


interface AlbumProps {
    album: ArtistAlbumItem;
    isLibrary?: boolean;
}


export default function Album({ album, isLibrary }: AlbumProps): React.ReactNode {

    const navigate = useNavigate();

    const dispatch = useDispatch();

     const handleAddAlbum = () => {
        dispatch(addAlbum(album));
        navigate("/library");
     }


    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <StyledLink to={`/album/${album.idAlbum}`}>
                <StyledArticle key={album.idAlbum}>
                    <StyledImage src={album.strAlbumThumb || ""} alt={album.strAlbum || ""} />
                    <AlbumTitle>{album.strAlbum}</AlbumTitle>
                    <AlbumInfo>{[album.strGenre, album.intYearReleased].filter(item => item && item.length > 0).join(" - ")}</AlbumInfo>
                </StyledArticle>
        </StyledLink>
        {!isLibrary && <AddAlbumButton onClick={handleAddAlbum}>Agregar a mi biblioteca</AddAlbumButton>}
        {isLibrary && <RemoveAlbumButton onClick={() => dispatch(removeAlbum(album))}>Quitar de mi biblioteca</RemoveAlbumButton>}
        </div>
    )
}