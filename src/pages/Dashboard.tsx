import {Button, HStack, Text, VStack} from '@chakra-ui/react';
import {useNavigate} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {useAuth} from '../context/AuthContext';
import Logo from '../components/the/Logo';

export function Dashbaord() {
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
        <HStack gap="16px">
          <Text fontSize="text.base" color="text-primary">
            {user?.username}
          </Text>
          <Button onClick={handleLogout} variant="outline" size="sm" borderRadius="100px">
            {t('dashboard.logout')}
          </Button>
        </HStack>
      </HStack>
      <h1>Dashboard</h1>
    </VStack>
  );
}
