import { useEffect, useState } from "react";
import { useAxios } from "../../Hooks/UseAxios";
import type { Artist, ArtistItem } from "../../interfaces";
import Biography from "../../components/Biography/Biography";
import  type { ArtistAlbum, ArtistAlbumItem } from "../../interfaces";
import Album from "../../components/Album/Album";
import Loading from "../../components/Loading/Loading";
import { ALBUM_URL, SEARCH_URL } from "../../constants";
import {
  ArtistsContainer,
  DiscographyContainer,
  DiscographyTitle,
  MessageContainer,
  SearchContainer,
  StyledArticle,
  StyledInput,
  StyledSection,
  StyledTitle,
} from "./styles";
import { useSelector } from "react-redux";
import type { RootState } from "../../reducers";

export default function Home(): React.ReactNode {
  const [search, setSearch] = useState<string | null>(null);
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };
  const state = useSelector((state: RootState) => state.songs.Albums);
  const { data, error, loading } = useAxios<Artist, {}>({
    url: SEARCH_URL,
    method: "GET",
    search,
    params: { s: search || "" },
  });
  
  const { data: discographyData, error: discographyError, loading: discographyLoading } = useAxios<ArtistAlbum, {}>({
    url: ALBUM_URL,
    method: "GET",
    search,
    params: { s: search || "" },
  });

  if(data?.artists) {
    sessionStorage.setItem("artist", JSON.stringify(search));
  }

  useEffect(() => {
    if(sessionStorage.getItem("artist")) {
      setSearch(JSON.parse(sessionStorage.getItem("artist") || ""));
    }
  }, []);


  if(discographyData?.album) {
    discographyData?.album.sort((a: ArtistAlbumItem, b: ArtistAlbumItem) => (Number(a.intYearReleased) - Number(b.intYearReleased)));
  }

  return (
    <StyledSection>
      <SearchContainer>
        <StyledTitle>
          Buscar por artista, Album o Canción
        </StyledTitle>
        <StyledInput
          type="text"
          name="search"
          id="search-input"
          placeholder="Buscar"
          value={search || ""}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSearch(e)}
          autoComplete="off"
        />
      </SearchContainer>
      {loading && <Loading />}
      {data && !data.artists && (
        <MessageContainer>
          No se encontraron resultados
        </MessageContainer>
      )}
      {error && (
        <StyledArticle>
          Hubo un problema, intenta mas tarde...
        </StyledArticle>
      )}
      {data && data.artists && (
        <ArtistsContainer>
          {data.artists.map((artist: ArtistItem) => (
            <Biography key={artist.idArtist} artist={artist} />
          ))}
        </ArtistsContainer>
      )}
      {discographyData && discographyData.album && (
        <>
        <DiscographyTitle>Discografia</DiscographyTitle>
        <DiscographyContainer>
        
        { discographyLoading && <Loading />}
        { discographyError && (
          <MessageContainer>
            Error...
          </MessageContainer>
        )}
          {discographyData.album.map((album: ArtistAlbumItem) => (
            <Album key={album.idAlbum} album={album} />
          ))}
        </DiscographyContainer>
        </>
      )}
    </StyledSection>
  );
}

