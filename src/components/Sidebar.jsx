import {
  Box,
  VStack,
  Avatar,
  Text,
  Button,
  HStack,
  Divider,
  Link,
  Spinner,
  Center,
} from '@chakra-ui/react'
import { FaMapMarkerAlt, FaEnvelope, FaLink, FaTwitter, FaBuilding, FaStar } from 'react-icons/fa'

const Sidebar = ({ userData, loading }) => {
  if (loading) {
    return (
      <Center py={10}>
        <Spinner color="blue.500" />
      </Center>
    )
  }

  if (!userData) {
    return (
      <Box p={4} textAlign="center">
        <Text color="gray.400">Failed to load user data</Text>
      </Box>
    )
  }

  const mockOrganizations = [
    { name: 'Org1', avatar: 'https://via.placeholder.com/40' },
    { name: 'Org2', avatar: 'https://via.placeholder.com/40' },
    { name: 'Org3', avatar: 'https://via.placeholder.com/40' },
  ]

  return (
    <VStack align="stretch" spacing={4}>
      <Box>
        <Avatar
          size="2xl"
          src={userData.avatar_url}
          name={userData.name}
          mb={4}
          border="1px"
          borderColor="#30363d"
        />
        <Text fontSize="xl" fontWeight="bold" mb={1}>
          {userData.name}
        </Text>
        <Text fontSize="lg" color="gray.400" mb={3}>
          {userData.login}
        </Text>
        <Button
          w="full"
          size="sm"
          bg="#21262d"
          color="white"
          border="1px"
          borderColor="#30363d"
          _hover={{ bg: '#30363d', borderColor: '#8b949e' }}
          mb={3}
        >
          Edit profile
        </Button>
      </Box>

      {userData.bio && (
        <Text fontSize="sm" color="gray.300">
          {userData.bio}
        </Text>
      )}

      <HStack spacing={4}>
        <HStack spacing={1}>
          <FaStar color="#8b949e" size={14} />
          <Text fontSize="sm" color="gray.400">
            {userData.followers}
          </Text>
          <Text fontSize="sm" fontWeight="bold">
            followers
          </Text>
        </HStack>
        <Text fontSize="sm" color="gray.400">·</Text>
        <HStack spacing={1}>
          <Text fontSize="sm" color="gray.400">
            {userData.following}
          </Text>
          <Text fontSize="sm" fontWeight="bold">
            following
          </Text>
        </HStack>
      </HStack>

      <VStack align="stretch" spacing={2}>
        {userData.location && (
          <HStack spacing={2} color="gray.400">
            <FaMapMarkerAlt size={14} />
            <Text fontSize="sm">{userData.location}</Text>
          </HStack>
        )}
        {userData.email && (
          <HStack spacing={2} color="gray.400">
            <FaEnvelope size={14} />
            <Link fontSize="sm" href={`mailto:${userData.email}`}>
              {userData.email}
            </Link>
          </HStack>
        )}
        {userData.blog && (
          <HStack spacing={2} color="gray.400">
            <FaLink size={14} />
            <Link fontSize="sm" href={userData.blog} isExternal>
              {userData.blog}
            </Link>
          </HStack>
        )}
        {userData.twitter_username && (
          <HStack spacing={2} color="gray.400">
            <FaTwitter size={14} />
            <Link fontSize="sm" href={`https://twitter.com/${userData.twitter_username}`} isExternal>
              @{userData.twitter_username}
            </Link>
          </HStack>
        )}
        {userData.company && (
          <HStack spacing={2} color="gray.400">
            <FaBuilding size={14} />
            <Text fontSize="sm">{userData.company}</Text>
          </HStack>
        )}
      </VStack>

      <Divider borderColor="#30363d" />

      <Box>
        <Text fontSize="sm" fontWeight="bold" mb={2}>
          Organizations
        </Text>
        <HStack spacing={2}>
          {mockOrganizations.map((org, index) => (
            <Avatar
              key={index}
              size="sm"
              src={org.avatar}
              name={org.name}
              border="1px"
              borderColor="#30363d"
            />
          ))}
        </HStack>
      </Box>
    </VStack>
  )
}

export default Sidebar
