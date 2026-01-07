import { StyledFooter, StyledText } from "./styles";

export default function Footer(): React.ReactNode {
    const year = new Date().getFullYear();
  return (
    <StyledFooter>
      <StyledText>Copyright © {year} Music App. All rights reserved.</StyledText>
    </StyledFooter>
  )
}

