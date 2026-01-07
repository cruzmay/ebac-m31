import { useParams } from "react-router";
import { useAxios } from "../../Hooks/UseAxios";
import { UNIQ_ALBUM_URL } from "../../constants";
import type { ArtistAlbum } from "../../interfaces";
import Loading from "../../components/Loading/Loading";
import {
  AlbumInfo,
  AlbumTitle,
  DescriptionText,
  ErrorText,
  NoDescriptionText,
  StyledArticle,
  StyledDescriptionArticle,
  StyledImage,
  StyledSection,
} from "./styles";

export default function Song(): React.ReactNode {

const { id } = useParams<{ id: string }>();

const { data, error, loading, } = useAxios<ArtistAlbum, {}>({
  url: UNIQ_ALBUM_URL,
  method: "GET",
  search: id || "",
  params: { m: id || "" },
});

  if (id && !data && !error && !loading) {
    return (
      <StyledSection>
        <Loading />
      </StyledSection>
    );
  }

  if (loading) {
    return (
      <StyledSection>
        <Loading />
      </StyledSection>
    );
  }

  if (error) {
    return (
      <StyledSection>
        <ErrorText>Hubo un problema, intenta más tarde...</ErrorText>
      </StyledSection>
    );
  }

  if (!loading && id && (!data || !data.album || data.album.length === 0)) {
    return (
      <StyledSection>
        <ErrorText>No se encontró información del álbum</ErrorText>
      </StyledSection>
    );
  }

  return (
    <StyledSection>
    <StyledArticle>
      <AlbumTitle>{data?.album[0].strAlbum}</AlbumTitle>
      <StyledImage src={data?.album[0].strAlbumThumb || ""} alt={data?.album[0].strAlbum || ""} />
      <AlbumInfo>{data?.album[0].strArtist}</AlbumInfo>
      <AlbumInfo>{data?.album[0].strGenre}</AlbumInfo>
      <AlbumInfo>{data?.album[0].intYearReleased}</AlbumInfo>
    </StyledArticle>
    <StyledDescriptionArticle>
      {data?.album[0].strDescriptionEN && !loading ? (
      <DescriptionText>{data?.album[0].strDescriptionEN}</DescriptionText>
      ) : (
        <>
        {loading && <Loading />}
        {!loading && !data?.album[0].strDescriptionEN && <NoDescriptionText>No description available</NoDescriptionText>}
        </>
      )}
    </StyledDescriptionArticle>
    </StyledSection>
  )
}

