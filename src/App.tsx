import { Grid, GridItem } from "@chakra-ui/react";
import NavBar from "./components/NavBar";

function App() {
  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "main aside"`,
      }}
    >
      <GridItem area={"nav"} bg="coral">
        <NavBar />
      </GridItem>
      <GridItem area={"aside"} bg="gold" hideBelow="lg">
        Aside
      </GridItem>
      <GridItem area={"main"} bg="lightblue">
        Main
      </GridItem>
    </Grid>
  );
}

export default App;
