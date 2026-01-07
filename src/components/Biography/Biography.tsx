import type { ArtistItem } from "../../interfaces/Artist";
import { BiographyContainer, BiographyText, BiographyTitle, ImageContainer, ArtistInfo, ArtistName, StyledArticle, StyledImage } from "./styles";

export default function Biography ({artist}: { artist: ArtistItem }) {
    return (
        <StyledArticle key={artist.idArtist}>
                <ImageContainer>
                <StyledImage src={artist.strArtistThumb || ""} alt={artist.strArtist || ""} />
                    <ArtistName>{artist.strArtist}</ArtistName>
                    <ArtistInfo>{artist.strGenre}</ArtistInfo>
                    <ArtistInfo>{artist.strLabel}</ArtistInfo>
                </ImageContainer>
                <BiographyContainer>
                    <BiographyTitle>{artist.strArtist}</BiographyTitle>
                    <BiographyText>{artist.strBiographyEN}</BiographyText>
                </BiographyContainer>
        </StyledArticle>
    )
}

