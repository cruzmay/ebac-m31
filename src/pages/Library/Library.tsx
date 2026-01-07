import { useSelector } from "react-redux";
import type { RootState } from "../../reducers";
import Album from "../../components/Album/Album";
import { StyledSection } from "../Home/styles";
import { LibrarySection, LibraryTitle } from "./styles";

const Library = () => {
const state = useSelector((state: RootState) => state.songs.Albums);
    return (
        <StyledSection>
            <LibraryTitle>Library</LibraryTitle>
            <LibrarySection>
            {state.map((album) => (
                <Album key={album.idAlbum} album={album} isLibrary={true} />
            ))}
            </LibrarySection>
            
        </StyledSection>
    )
}

export default Library;