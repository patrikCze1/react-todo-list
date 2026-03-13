import {
  Box,
  Button,
  Center,
  Heading,
  HStack,
  Image,
  Input,
  Text,
  VStack,
} from '@chakra-ui/react';
import {type FormEvent, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Link as RouterLink, useNavigate} from 'react-router-dom';
import axios from 'axios';
import logo from '../assets/logo.svg';
import iconShow from '../assets/icons/icon-show.svg';
import iconHide from '../assets/icons/icon.hide.svg';
import iconForward from '../assets/icons/icon-foward.svg';

const API_URL = 'http://localhost:3001';

export function Registration() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/register`, {
        username,
        password,
      });

      const {accessToken, refreshToken} = response.data;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);

      navigate('/');
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data.error);
      } else {
        setError(t('registration.error.generic'));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isSubmitDisabled = !username || !password || isLoading;

  return (
    <Center height="100vh" width="100vw">
      <VStack gap="24px" width="100%" maxWidth="480px" padding="0 16px">
        <HStack gap="10px">
          <Image src={logo} alt="Logo" width="40px" height="35px" />
          <Text
            fontSize="heading.2"
            fontWeight="heading.1"
            color="fill-brand"
          >
            Zentask
          </Text>
        </HStack>

        <Box
          as="form"
          onSubmit={handleSubmit}
          width="100%"
          padding="32px"
          borderRadius="16px"
          backgroundColor="#FFFFFF"
          border="2px dashed"
          borderColor="border-brand"
        >
          <VStack gap="24px" align="stretch">
            <VStack gap="12px" align="flex-start">
              <Heading
                as="h1"
                fontSize="heading.2"
                fontWeight="heading.1"
                color="text-primary"
              >
                {t('registration.heading')}
              </Heading>
              <Text
                fontSize="text.base"
                fontWeight="text.base"
                color="text-secondary"
                lineHeight="1.5"
              >
                {t('registration.description')}
              </Text>
            </VStack>

            <VStack gap="16px" align="stretch">
              <Box>
                <Text
                  as="label"
                  fontSize="text.small"
                  fontWeight="text.alternative"
                  color="text-primary"
                  marginBottom="6px"
                  display="block"
                >
                  <Text as="span" color="text-danger">
                    *
                  </Text>{' '}
                  {t('registration.username')}
                </Text>
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  size="lg"
                  borderColor="border-gray"
                  borderRadius="8px"
                  backgroundColor="#FFFFFF"
                  _focus={{borderColor: 'border-brand'}}
                />
              </Box>

              <Box>
                <Text
                  as="label"
                  fontSize="text.small"
                  fontWeight="text.alternative"
                  color="text-primary"
                  marginBottom="6px"
                  display="block"
                >
                  <Text as="span" color="text-danger">
                    *
                  </Text>{' '}
                  {t('registration.password')}
                </Text>
                <Box position="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    size="lg"
                    borderColor="border-gray"
                    borderRadius="8px"
                    backgroundColor="#FFFFFF"
                    paddingRight="40px"
                    _focus={{borderColor: 'border-brand'}}
                  />
                  <button
                    type="button"
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                    }}
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword
                        ? t('registration.password.hide')
                        : t('registration.password.show')
                    }
                  >
                    <Image
                      src={showPassword ? iconHide : iconShow}
                      alt=""
                      width="20px"
                      height="20px"
                    />
                  </button>
                </Box>
              </Box>
            </VStack>

            {error && (
              <Text
                fontSize="text.small"
                color="text-danger"
                textAlign="center"
              >
                {error}
              </Text>
            )}

            <Button
              type="submit"
              width="100%"
              size="lg"
              disabled={isSubmitDisabled}
              loading={isLoading}
              borderRadius="100px"
              fontSize="text.base"
              fontWeight="text.alternative"
              height="48px"
            >
              <HStack gap="8px">
                <Text>{t('registration.submit')}</Text>
                <Image
                  src={iconForward}
                  alt=""
                  width="16px"
                  height="16px"
                  filter="brightness(0) invert(1)"
                />
              </HStack>
            </Button>

            <Text
              fontSize="text.small"
              color="text-secondary"
              textAlign="center"
            >
              {t('registration.haveAccount')}{' '}
              <RouterLink
                to="/login"
                style={{color: '#0F62FE', fontWeight: 500}}
              >
                {t('registration.logIn')}
              </RouterLink>
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Center>
  );
}
