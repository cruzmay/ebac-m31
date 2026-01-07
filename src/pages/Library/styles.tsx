import styled from "styled-components";

const LibrarySection = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 2.5rem;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
`;

const LibraryTitle = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: white;
  margin: 0;
  margin-bottom: 2.5rem;
  margin-top: 2.5rem;
`;

export { LibrarySection, LibraryTitle };