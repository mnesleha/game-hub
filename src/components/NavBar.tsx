import { HStack, Image, Text } from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import { ColorModeButton } from "./ui/color-mode";

const NavBar = () => {
  return (
    <HStack>
      <Image src={logo} alt="Logo" boxSize="60px" />
      <Text fontSize="2xl" fontWeight="bold">
        Game Hub
      </Text>
      <ColorModeButton ml="auto" />
    </HStack>
  );
};

export default NavBar;
