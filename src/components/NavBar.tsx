import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/logo.webp";
import { ColorModeButton } from "./ui/color-mode";
import SearchInput from "./SearchInput";

const NavBar = () => {
  return (
    <HStack>
      <Image src={logo} alt="Logo" boxSize="60px" />
      <SearchInput />
      <ColorModeButton ml="auto" />
    </HStack>
  );
};

export default NavBar;
