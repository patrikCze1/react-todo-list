import {Box, HStack, SkeletonCircle, SkeletonText, VStack} from '@chakra-ui/react';
import {Navigate, Outlet} from 'react-router-dom';
import {useAuth} from '../../context/AuthContext';

function LoadingSkeleton() {
  return (
    <VStack padding="24px" align="stretch" gap="24px">
      <HStack justifyContent="space-between">
        <SkeletonText noOfLines={1} width="120px" />
        <HStack gap="16px">
          <SkeletonCircle size="8" />
          <SkeletonText noOfLines={1} width="80px" display={{base: 'none', md: 'block'}} />
        </HStack>
      </HStack>

      <Box bg="fill-white" borderRadius="16px" padding="32px">
        <HStack justifyContent="space-between" alignItems="flex-start">
          <Box>
            <SkeletonText noOfLines={1} width="200px" />
            <SkeletonText noOfLines={1} width="140px" marginTop="12px" />
          </Box>
          <SkeletonText noOfLines={1} width="100px" height="36px" />
        </HStack>
        <VStack align="stretch" gap="16px" marginTop="40px">
          <SkeletonText noOfLines={1} width="60px" />
          <SkeletonText noOfLines={2} width="100%" />
          <SkeletonText noOfLines={2} width="100%" />
        </VStack>
      </Box>
    </VStack>
  );
}

export function ProtectedRoute() {
  const {isAuthenticated, isLoading} = useAuth();

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
