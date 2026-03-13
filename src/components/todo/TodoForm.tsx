import {Box, Button, Heading, HStack, Image, Input, Text, Textarea} from '@chakra-ui/react';
import {type FormEvent, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router-dom';
import iconBackwards from '../../assets/icons/icon-backwards.svg';
import iconCheck from '../../assets/icons/icon-check.svg';
import axiosInstance from '../../api/axiosInstance';

export default function TodoForm() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const {id} = useParams<{id: string}>();
  const isEditing = Boolean(id);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    axiosInstance.get(`/api/todo/${id}`).then((res) => {
      const todo = res.data.todo ?? res.data;
      setTitle(todo.title);
      setDescription(todo.description ?? '');
    });
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isEditing) {
        await axiosInstance.put(`/api/todo/${id}`, {title, description: description || undefined});
      } else {
        await axiosInstance.post('/api/todo', {title, description: description || undefined});
      }
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box bg="fill-white" borderRadius="16px" padding="32px" marginTop="8px">
      <Box as="form" onSubmit={handleSubmit}>
        <HStack gap="12px" alignItems="center">
          <Box
            as="button"
            onClick={() => navigate('/')}
            width="36px"
            height="36px"
            minWidth="36px"
            borderRadius="50%"
            border="1px solid"
            borderColor="border-gray"
            display="flex"
            alignItems="center"
            justifyContent="center"
            cursor="pointer"
            bg="transparent"
          >
            <Image src={iconBackwards} alt="" width="16px" height="16px" />
          </Box>
          <Heading fontSize="heading.1" fontWeight="heading.1" color="text-primary">
            {t(isEditing ? 'todoForm.headingEdit' : 'todoForm.heading')}
          </Heading>
        </HStack>

        <Box marginTop="24px">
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
            {t('todoForm.title')}
          </Text>
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            size="lg"
            borderColor="border-gray"
            borderRadius="4px"
            backgroundColor="#FFFFFF"
            _focus={{borderColor: 'border-brand'}}
          />
        </Box>

        <Box marginTop="24px">
          <Text
            as="label"
            fontSize="text.small"
            fontWeight="text.alternative"
            color="text-secondary"
            marginBottom="6px"
            display="block"
          >
            {t('todoForm.description')}
          </Text>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            borderColor="border-gray"
            borderRadius="4px"
            backgroundColor="#FFFFFF"
            fontSize="text.base"
            _focus={{borderColor: 'border-brand'}}
          />
        </Box>

        <HStack justifyContent="space-between" marginTop="32px">
          <Button
            type="button"
            onClick={() => navigate('/')}
            variant="outline"
            size="sm"
            borderRadius="100px"
            fontSize="text.small"
            fontWeight="text.alternative"
            bg="fill-gray"
            color="text-primary"
            borderColor="fill-gray"
            _hover={{bg: 'fill-gray-hover'}}
          >
            {t('todoForm.cancel')}
          </Button>
          <Button
            type="submit"
            size="sm"
            borderRadius="100px"
            fontSize="text.small"
            fontWeight="text.alternative"
            disabled={!title || isLoading}
            loading={isLoading}
          >
            <HStack gap="4px">
              <Text color="text-white">{t('todoForm.save')}</Text>
              <Image src={iconCheck} alt="" width="16px" height="16px" filter="brightness(0) invert(1)" />
            </HStack>
          </Button>
        </HStack>
      </Box>
    </Box>
  );
}
