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
  Stack,
} from '@chakra-ui/react';
import {type FormEvent, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Link as RouterLink, useNavigate} from 'react-router-dom';
import iconShow from '../../assets/icons/icon-show.svg';
import iconHide from '../../assets/icons/icon.hide.svg';
import iconForward from '../../assets/icons/icon-foward.svg';
import {useAuth} from '../../context/AuthContext';
import Logo from '../the/Logo';

interface AuthLayoutProps {
  mode: 'login' | 'register';
  heading: string;
  description: string;
  submitLabel: string;
  footerText: string;
  footerLinkLabel: string;
  footerLinkTo: string;
  errorGenericKey: string;
}

export function AuthLayout({
  mode,
  heading,
  description,
  submitLabel,
  footerText,
  footerLinkLabel,
  footerLinkTo,
  errorGenericKey,
}: AuthLayoutProps) {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const auth = useAuth();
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
      if (mode === 'login') {
        await auth.login(username, password);
      } else {
        await auth.register(username, password);
      }
      navigate('/');
    } catch (err) {
      if (err instanceof Error && 'response' in err) {
        const axiosErr = err as {response?: {data?: {error?: string}}};
        setError(axiosErr.response?.data?.error ?? t(errorGenericKey));
      } else {
        setError(t(errorGenericKey));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isSubmitDisabled = !username || !password || isLoading;

  return (
    <Center height="100vh" width="100vw">
      <VStack gap="24px" width="100%" maxWidth="580px" padding="0 16px">
        <Logo />

        <Box
          as="form"
          onSubmit={handleSubmit}
          width="100%"
          padding="32px"
          borderRadius="16px"
          backgroundColor="#FFFFFF"
          borderColor="border-brand"
        >
          <VStack gap="24px" align="stretch">
            <VStack gap="12px" align="flex-start">
              <Heading as="h1" fontSize="heading.2" fontWeight="heading.1" color="text-primary">
                {heading}
              </Heading>
              <Text
                fontSize="text.base"
                fontWeight="text.base"
                color="text-secondary"
                lineHeight="1.5"
              >
                {description}
              </Text>
            </VStack>

            <VStack gap="16px" align="stretch">
              <Box>
                <Text
                  as="label"
                  fontSize="text.small"
                  fontWeight="text.alternative"
                  color="text-secondary"
                  marginBottom="6px"
                  display="block"
                >
                  <Text as="span" color="text-danger">
                    *
                  </Text>{' '}
                  {t('auth.username')}
                </Text>
                <Input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  size="lg"
                  borderColor="border-gray"
                  borderRadius="4px"
                  backgroundColor="#FFFFFF"
                  _focus={{borderColor: 'border-brand'}}
                />
              </Box>

              <Box>
                <Text
                  as="label"
                  fontSize="text.small"
                  fontWeight="text.alternative"
                  color="text-secondary"
                  marginBottom="6px"
                  display="block"
                >
                  <Text as="span" color="text-danger">
                    *
                  </Text>{' '}
                  {t('auth.password')}
                </Text>
                <Box position="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    size="lg"
                    borderColor="border-gray"
                    borderRadius="4px"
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
                    aria-label={showPassword ? t('auth.password.hide') : t('auth.password.show')}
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
              <Text fontSize="text.small" color="text-danger" textAlign="center">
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
                <Text color="white">{submitLabel}</Text>
                <Image
                  src={iconForward}
                  alt=""
                  width="16px"
                  height="16px"
                  filter="brightness(0) invert(1)"
                />
              </HStack>
            </Button>

            <Text fontSize="text.small" color="text-secondary" textAlign="center">
              {footerText}{' '}
              <RouterLink to={footerLinkTo} style={{color: '#0F62FE', fontWeight: 500}}>
                {footerLinkLabel}
              </RouterLink>
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Center>
  );
}
