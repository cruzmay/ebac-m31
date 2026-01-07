import { LoadingContainer, Spinner } from "./styles";

export default function Loading(): React.ReactNode {
  return (
    <LoadingContainer>
      <Spinner />
    </LoadingContainer>
  );
}

