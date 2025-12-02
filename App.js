import styled from "styled-components/native";
import { Text, View } from "react-native";

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const Button = styled.TouchableOpacity`
  background-color: skyblue;
  padding: 10px 16px;
  border-radius: 8px;
`;

export default function App() {
  return (
    <Container>
      <Button>
        <Text>Click Me</Text>
      </Button>
    </Container>
  );
}
