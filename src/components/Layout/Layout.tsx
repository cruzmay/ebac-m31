import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import { StyledContainer, StyledMain } from "./styles";

export default function Layout({ children }: { children: React.ReactNode }): React.ReactNode {
  return (
    <StyledContainer>
      <Header />
      <StyledMain>
        {children}
      </StyledMain>
      <Footer />
    </StyledContainer>
  )
}

