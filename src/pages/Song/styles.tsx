import styled from "styled-components";

const StyledSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;

  @media (min-width: 1024px) {
    flex-direction: row;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1rem;
  }

  padding: 0 1rem;

  @media (min-width: 1024px) {
    padding: 0;
  }
`;

const StyledArticle = styled.article`
  display: flex;
  flex: 1;
  width: 100%;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  margin-top: 2.5rem;
  gap: 0.5rem;
`;

const StyledDescriptionArticle = styled.article`
  display: flex;
  flex: 1;
  width: 100%;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
`;

const AlbumTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin: 0;
`;

const StyledImage = styled.img`
  width: 100%;
  max-width: 37.5rem;
  height: 100%;
  object-fit: cover;
  border-radius: 0.375rem;
`;

const AlbumInfo = styled.p`
  font-size: 0.875rem;
  color: #9ca3af;
  margin: 0.25rem 0;
`;

const DescriptionText = styled.p`
  font-size: 0.875rem;
  color: #9ca3af;
  margin: 0;
`;

const NoDescriptionText = styled.p`
  font-size: 1rem;
  font-weight: bold;
  color: #9ca3af;
  margin: 0;
`;

const ErrorText = styled.p`
  color: white;
  margin: 0;
`;

export {
  StyledSection,
  StyledArticle,
  StyledDescriptionArticle,
  AlbumTitle,
  StyledImage,
  AlbumInfo,
  DescriptionText,
  NoDescriptionText,
  ErrorText,
};

