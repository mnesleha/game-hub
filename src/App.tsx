import { Grid, GridItem } from "@chakra-ui/react";

function App() {
  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "main aside"`,
      }}
    >
      <GridItem area={"nav"} bg="coral">
        Nav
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
