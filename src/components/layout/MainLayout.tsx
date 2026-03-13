import {Avatar, Button, HStack, Text, VStack} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {Outlet, useNavigate} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';
import Logo from '../the/Logo';

export default function MainLayout() {
  const {user, logout} = useAuth();
  const navigate = useNavigate();
  const {t} = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <VStack padding="24px" align="stretch">
      <HStack justifyContent="space-between">
        <Logo />
        <HStack gap="32px">
          <Avatar.Root size="sm">
            <Avatar.Fallback name={user?.username} />
          </Avatar.Root>
          <Text fontSize="text.base" color="text-primary">
            {user?.username}
          </Text>
          <Button onClick={handleLogout} variant="outline" size="sm" borderRadius="100px">
            {t('layout.logout')}
          </Button>
        </HStack>
      </HStack>
      <Outlet />
    </VStack>
  );
}
