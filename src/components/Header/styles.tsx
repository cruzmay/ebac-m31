import styled from "styled-components";
import { Link } from "react-router";
import { IoDisc } from "react-icons/io5";

const StyledHeader = styled.header`
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StyledLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: white;
`;

const StyledTitle = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
`;

const StyledIcon = styled(IoDisc)`
  font-size: 1.5rem;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const StyledButton = styled.button`
  outline: 1px solid white;
  color: white;
  padding: 0.5rem;
  border-radius: 0.375rem;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #2563eb;
  }
`;

const StyledRegisterButton = styled(StyledButton)`
  background: linear-gradient(to right, #3b82f6, #a855f7);
  outline: none;

  &:hover {
    background: #2563eb;
  }
`;

export { StyledHeader, StyledLink, StyledTitle, StyledIcon, ButtonContainer, StyledButton, StyledRegisterButton };

