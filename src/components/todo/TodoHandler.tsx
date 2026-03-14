import {Box, Heading, Image, Text, VStack} from '@chakra-ui/react';
import {useCallback, useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigate} from 'react-router-dom';
import axiosInstance from '../../api/axiosInstance';
import logo from '../../assets/logo.svg';
import type {Todo} from '../../types/todo';
import {toaster} from '../ui/toaster';
import TodoCard from './TodoCard';

export default function TodoHandler() {
  const {t} = useTranslation();
  const navigate = useNavigate();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTodos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get<{todos: Todo[]}>('/api/todo/list');

      setTodos(res.data.todos);
    } catch (error) {
      console.error('Error fetching todos:', error);
      toaster.error({title: t('toast.error')});
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleToggle = async (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      const endpoint = todo.completed ? `/api/todo/${id}/incomplete` : `/api/todo/${id}/complete`;
      await axiosInstance.post(endpoint);
      setTodos((prev) => prev.map((t) => (t.id === id ? {...t, completed: !t.completed} : t)));
      toaster.success({title: t('toast.updated')});
    } catch {
      toaster.error({title: t('toast.error')});
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/todo/${id}/edit`);
  };

  const handleDelete = async (id: string) => {
    try {
      await axiosInstance.delete(`/api/todo/${id}`);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      toaster.success({title: t('toast.deleted')});
    } catch {
      toaster.error({title: t('toast.error')});
    }
  };

  if (loading) return null;

  const pending = todos.filter((t) => !t.completed);
  const completed = todos.filter((t) => t.completed);

  return (
    <VStack align="stretch" gap="32px" marginTop="24px">
      {!pending.length && (
        <Box
          marginTop="80px"
          marginBottom="80px"
          gap="8px"
          justifyContent="center"
          alignItems="center"
          display="flex"
          flexDirection="column"
        >
          <Image src={logo} alt="Logo" width="80px" height="70px" opacity={0.3} />
          <Heading fontSize="text.base" fontWeight="heading.2" color="text-primary" marginTop="8px">
            {t('dashboard.emptyTitle')}
          </Heading>
          <Text fontSize="text.small" color="text-tertiary">
            {t('dashboard.emptyDescription')}
          </Text>
        </Box>
      )}

      {pending.length > 0 && (
        <Box>
          <Heading
            fontSize="heading.2"
            fontWeight="heading.2"
            color="text-primary"
            borderBottom="1px solid"
            borderColor="border-gray"
            paddingBottom="8px"
          >
            {t('dashboard.pending')}
          </Heading>
          <Box>
            {pending.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </Box>
        </Box>
      )}

      {completed.length > 0 && (
        <Box>
          <Heading
            fontSize="heading.2"
            fontWeight="heading.2"
            color="text-primary"
            borderBottom="1px solid"
            borderColor="border-gray"
            paddingBottom="8px"
          >
            {t('dashboard.completed')}
          </Heading>
          <Box>
            {completed.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </Box>
        </Box>
      )}
    </VStack>
  );
}
