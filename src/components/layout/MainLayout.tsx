import {Avatar, Box, HStack, Image, Text, VStack} from '@chakra-ui/react';
import {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Outlet, useNavigate} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';
import Logo from '../the/Logo';
import iconBackwards from '../../assets/icons/icon-backwards.svg';

export default function MainLayout() {
  const {user, logout} = useAuth();
  const navigate = useNavigate();
  const {t} = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <VStack padding="24px" align="stretch" gap="24px">
      <HStack justifyContent="space-between">
        <Logo />
        <HStack gap="16px">
          <Box position="relative" ref={menuRef}>
            <Box cursor="pointer" onClick={() => setMenuOpen((prev) => !prev)}>
              <Avatar.Root size="sm">
                <Avatar.Fallback name={user?.username} />
              </Avatar.Root>
            </Box>

            {menuOpen && (
              <Box
                position="absolute"
                right="0"
                top="100%"
                marginTop="8px"
                zIndex="10"
                bg="fill-white"
                borderRadius="12px"
                boxShadow="0 4px 16px rgba(0, 0, 0, 0.1)"
                border="1px solid"
                borderColor="border-gray"
                padding="4px"
                minWidth="140px"
              >
                <Box
                  as="button"
                  width="100%"
                  display="flex"
                  alignItems="center"
                  gap="8px"
                  padding="8px 12px"
                  borderRadius="8px"
                  cursor="pointer"
                  bg="transparent"
                  border="none"
                  _hover={{bg: 'fill-gray'}}
                  onClick={handleLogout}
                >
                  <Image src={iconBackwards} alt="" width="16px" height="16px" />
                  <Text fontSize="text.base" fontWeight="text.base" color="text-primary">
                    {t('layout.logout')}
                  </Text>
                </Box>
              </Box>
            )}
          </Box>

          <Text fontSize="text.base" color="text-primary" display={{base: 'none', md: 'block'}}>
            {user?.username}
          </Text>
        </HStack>
      </HStack>
      <Outlet />
    </VStack>
  );
}
