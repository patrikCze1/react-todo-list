import {
  Box,
  Button,
  FieldErrorText,
  FieldLabel,
  FieldRoot,
  Heading,
  HStack,
  Image,
  Input,
  Span,
  Text,
  Textarea,
} from '@chakra-ui/react';
import {type FormEvent, useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router-dom';
import iconBackwards from '../../assets/icons/icon-backwards.svg';
import iconCheck from '../../assets/icons/icon-check.svg';
import axiosInstance from '../../api/axiosInstance';
import {toaster} from '../ui/toaster';

export default function TodoForm() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const {id} = useParams<{id: string}>();
  const isEditing = Boolean(id);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleError, setTitleError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchTodo = useCallback(
    async (id: string) => {
      setIsLoading(true);
      try {
        const res = await axiosInstance.get(`/api/todo/${id}`);
        const todo = res.data.todo ?? res.data;
        setTitle(todo.title);
        setDescription(todo.description ?? '');
      } catch (error) {
        console.error('Error fetching todo:', error);
        toaster.error({title: t('toast.error')});
      } finally {
        setIsLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    if (!id) return;
    fetchTodo(id);
  }, [id, fetchTodo]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setTitleError(t('todoForm.titleRequired'));
      return;
    }

    setTitleError('');
    setIsLoading(true);

    try {
      if (isEditing) {
        await axiosInstance.put(`/api/todo/${id}`, {title, description: description || undefined});
        toaster.success({title: t('toast.updated')});
      } else {
        await axiosInstance.post('/api/todo', {title, description: description || undefined});
        toaster.success({title: t('toast.created')});
      }
      navigate('/');
    } catch {
      toaster.error({title: t('toast.error')});
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box bg="fill-white" borderRadius="16px" padding="32px" marginTop="8px">
      <HStack gap="12px" alignItems="center">
        <Box
          as="button"
          width="36px"
          height="36px"
          minWidth="36px"
          borderRadius="50%"
          display="flex"
          alignItems="center"
          justifyContent="center"
          cursor="pointer"
          bg="fill-gray"
          _hover={{bg: 'fill-gray-hover'}}
          onClick={() => navigate('/')}
        >
          <Image src={iconBackwards} alt="" width="16px" height="16px" />
        </Box>
        <Heading fontSize="heading.1" fontWeight="heading.1" color="text-primary">
          {t(isEditing ? 'todoForm.headingEdit' : 'todoForm.heading')}
        </Heading>
      </HStack>

      <Box as="form" onSubmit={handleSubmit}>
        <FieldRoot invalid={!!titleError} marginTop="24px">
          {/* @ts-expect-error Chakra v3 + React 19 children typing issue */}
          <FieldLabel fontSize="text.small" fontWeight="text.alternative" color="text-secondary">
            <Span color="text-danger">*</Span> {t('todoForm.title')}
          </FieldLabel>
          <Input
            type="text"
            value={title}
            size="lg"
            borderRadius="4px"
            _focus={{borderColor: 'border-brand'}}
            onChange={(e) => {
              setTitle(e.target.value);
              if (titleError) setTitleError('');
            }}
          />
          {/* @ts-expect-error Chakra v3 + React 19 children typing issue */}
          <FieldErrorText fontSize="text.small" color="text-danger">
            {titleError}
          </FieldErrorText>
        </FieldRoot>

        <FieldRoot marginTop="24px">
          {/* @ts-expect-error Chakra v3 + React 19 children typing issue */}
          <FieldLabel fontSize="text.small" fontWeight="text.alternative" color="text-secondary">
            {t('todoForm.description')}
          </FieldLabel>
          <Textarea
            value={description}
            rows={4}
            borderRadius="4px"
            fontSize="text.base"
            _focus={{borderColor: 'border-brand'}}
            onChange={(e) => setDescription(e.target.value)}
          />
        </FieldRoot>

        <HStack
          flexDirection={{base: 'column-reverse', md: 'row'}}
          justifyContent="space-between"
          marginTop="32px"
          gap="12px"
        >
          <Button
            type="button"
            variant="outline"
            size="sm"
            borderRadius="100px"
            fontSize="text.small"
            fontWeight="text.alternative"
            bg="fill-gray"
            color="text-primary"
            borderColor="fill-gray"
            _hover={{bg: 'fill-gray-hover'}}
            width={{base: '100%', md: 'auto'}}
            onClick={() => navigate('/')}
          >
            {isEditing ? t('todoForm.cancel') : t('todoForm.discard')}
          </Button>
          <Button
            type="submit"
            size="sm"
            borderRadius="100px"
            fontSize="text.small"
            fontWeight="text.alternative"
            disabled={isLoading}
            loading={isLoading}
            width={{base: '100%', md: 'auto'}}
          >
            <HStack gap="4px">
              <Text color="text-white">
                {isEditing ? t('todoForm.save') : t('todoForm.create')}
              </Text>
              <Image
                src={iconCheck}
                alt=""
                width="16px"
                height="16px"
                filter="brightness(0) invert(1)"
              />
            </HStack>
          </Button>
        </HStack>
      </Box>
    </Box>
  );
}
