import {HStack, Image, Text} from '@chakra-ui/react';
import logo from '../../assets/logo.svg';

export default function Logo() {
  return (
    <HStack gap="10px">
      <Image src={logo} alt="Logo" width="40px" height="35px" />
      <Text fontSize="heading.2" fontWeight="heading.1" color="fill-brand">
        Zentask
      </Text>
    </HStack>
  );
}
