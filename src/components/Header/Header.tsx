import { IoDisc } from "react-icons/io5";
import { ButtonContainer, StyledHeader, StyledIcon, StyledLink, StyledRegisterButton, StyledButton, StyledTitle } from "./styles";

export default function Header(): React.ReactNode {
  return (
    <StyledHeader>
      <StyledLink to="/">
        <StyledIcon /> 
        <StyledTitle>Music App</StyledTitle>
      </StyledLink>
      
      <ButtonContainer>
        <StyledLink to="/library">Biblioteca</StyledLink>
        <StyledButton>Login</StyledButton>
        <StyledRegisterButton>Register</StyledRegisterButton>
      </ButtonContainer>
    </StyledHeader>
  )
}

