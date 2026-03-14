import {Box, HStack, IconButton, Image, Text} from '@chakra-ui/react';
import {useRef, useState, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import type {Todo} from '../../types/todo';
import iconMore from '../../assets/icons/icon-more.svg';
import iconCheck from '../../assets/icons/icon-check.svg';
import iconEdit from '../../assets/icons/icon-edit.svg';
import iconDelete from '../../assets/icons/icon-delete.svg';

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

function CheckCircle({checked, onClick}: {checked: boolean; onClick: () => void}) {
  return (
    <Box
      as="button"
      width="28px"
      height="28px"
      minWidth="28px"
      borderRadius="50%"
      border={checked ? 'none' : '2px solid'}
      borderColor="border-gray"
      bg={checked ? 'fill-brand' : 'transparent'}
      display="flex"
      alignItems="center"
      justifyContent="center"
      cursor="pointer"
      _hover={{borderColor: checked ? undefined : 'fill-brand'}}
      onClick={onClick}
    >
      {checked && (
        <Image
          src={iconCheck}
          alt="Check"
          width="16px"
          height="16px"
          style={{filter: 'brightness(0) invert(1)'}}
        />
      )}
    </Box>
  );
}

export default function TodoCard({todo, onToggle, onEdit, onDelete}: TodoCardProps) {
  const {t} = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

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
    <HStack padding="16px 0" justifyContent="space-between" alignItems="center">
      <HStack gap="12px" alignItems="center">
        <CheckCircle checked={todo.completed} onClick={() => onToggle(todo.id)} />
        <Box>
          <Text
            fontSize="heading.3"
            fontWeight="heading.3"
            color="text-primary"
            paddingBottom="4px"
          >
            {todo.title}
          </Text>
          {todo.description && (
            <Text fontSize="text.base" color="text-tertiary" marginTop="2px">
              {todo.description}
            </Text>
          )}
        </Box>
      </HStack>

      <Box position="relative" ref={menuRef}>
        <IconButton
          aria-label="More options"
          variant="ghost"
          size="sm"
          padding="0"
          minWidth="auto"
          backgroundColor="transparent"
          _hover={{bg: 'fill-gray-hover'}}
          rounded="full"
          w="36px"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <Image src={iconMore} alt="" width="16px" height="16px" />
        </IconButton>

        {menuOpen && (
          <Box
            position="absolute"
            right="0"
            top="100%"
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
              onClick={() => {
                setMenuOpen(false);
                onEdit(todo.id);
              }}
            >
              <Image src={iconEdit} alt="" width="16px" height="16px" />
              <Text fontSize="text.base" fontWeight="text.base" color="text-primary">
                {t('todo.edit')}
              </Text>
            </Box>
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
              onClick={() => {
                setMenuOpen(false);
                onDelete(todo.id);
              }}
            >
              <Image
                src={iconDelete}
                alt=""
                width="16px"
                height="16px"
                style={{
                  filter:
                    'brightness(0) saturate(100%) invert(15%) sepia(90%) saturate(5000%) hue-rotate(0deg)',
                }}
              />
              <Text fontSize="text.base" fontWeight="text.base" color="text-danger">
                {t('todo.delete')}
              </Text>
            </Box>
          </Box>
        )}
      </Box>
    </HStack>
  );
}
