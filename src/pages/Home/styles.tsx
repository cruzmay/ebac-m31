import styled from "styled-components";

const StyledSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
`;

const SearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
`;

const StyledTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin: 0;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 0.5rem;
  border-radius: 0.375rem;
  background-color: #374151;
  color: white;
  border: none;
  outline: none;

  &::placeholder {
    color: #9ca3af;
  }
`;

const MessageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: white;
`;

const StyledArticle = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: white;
`;

const ArtistsContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 1280px;
  margin: 0 auto;
  width: 100%;
  padding: 0 1rem;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  color: white;
`;

const DiscographyTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-align: left;
  margin-top: 2.5rem;
  margin-bottom: 2.5rem;
`;

const DiscographyContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  max-width: 1280px;
  margin: 0 auto;
  width: 100%;
  padding: 0 1rem;
  align-items: center;
  justify-content: space-between;
  gap: 2.5rem;
  color: white;
`;

export {
  StyledSection,
  SearchContainer,
  StyledTitle,
  StyledInput,
  MessageContainer,
  StyledArticle,
  ArtistsContainer,
  DiscographyTitle,
  DiscographyContainer,
};

