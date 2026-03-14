import {Box, Button, Heading, HStack, Image, Text} from '@chakra-ui/react';
import {useTranslation} from 'react-i18next';
import {useAuth} from '../context/AuthContext';
import iconAdd from '../assets/icons/icon-add.svg';
import TodoHandler from '../components/todo/TodoHandler';
import {useNavigate} from 'react-router-dom';

export function Dashboard() {
  const {user} = useAuth();
  const {t} = useTranslation();
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString('cs-CZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  function handleCreateNewTaskClick() {
    navigate('/todo/new');
  }

  return (
    <Box bg="fill-white" borderRadius="16px" padding="32px" marginTop="8px">
      <HStack
        flexDirection={{base: 'column', md: 'row'}}
        justifyContent="space-between"
        alignItems="flex-start"
        gap="16px"
      >
        <Box>
          <Heading fontSize="heading.1" fontWeight="heading.1" color="text-primary">
            {t('dashboard.greeting', {name: user?.username})}
          </Heading>
          <Text fontSize="text.base" color="text-tertiary" marginTop="4px">
            {today}
          </Text>
        </Box>
        <Button
          size="sm"
          borderRadius="100px"
          width={{base: '100%', md: 'auto'}}
          onClick={handleCreateNewTaskClick}
        >
          <HStack gap="4px">
            <Text color="text-white" fontSize="text.small" fontWeight="text.alternative">
              {t('dashboard.addTask')}
            </Text>
            <Image
              src={iconAdd}
              alt=""
              width="16px"
              height="16px"
              filter="brightness(0) invert(1)"
            />
          </HStack>
        </Button>
      </HStack>

      <TodoHandler />
    </Box>
  );
}
