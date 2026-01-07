import styled from "styled-components";

const StyledArticle = styled.article`
  display: flex;
  gap: 1.75rem;
  margin-top: 2.25rem;
  flex-direction: column;

  @media (min-width: 1024px) {
    flex-direction: row;
    padding: 0 1rem;
  }

  padding: 0 1rem;

  @media (min-width: 1024px) {
    padding: 0;
  }
`;

const ImageContainer = styled.div`
  display: flex;
  flex: 1;
  max-width: 25rem;
  flex-direction: column;
  justify-content: flex-start;
`;

const StyledImage = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: 0.375rem;
`;

const ArtistName = styled.p`
  font-size: 1.125rem;
  font-weight: bold;
  margin: 0.5rem 0 0 0;
  color: white;
`;

const ArtistInfo = styled.p`
  font-size: 0.875rem;
  color: #9ca3af;
  margin: 0.25rem 0;
`;

const BiographyContainer = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
`;

const BiographyTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 0.75rem;
  color: white;
`;

const BiographyText = styled.p`
  font-size: 0.875rem;
  color: #d1d5db;
  margin: 0;
`;

export { StyledArticle, ImageContainer, StyledImage, ArtistName, ArtistInfo, BiographyContainer, BiographyTitle, BiographyText };

