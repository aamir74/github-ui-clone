import { Box, Text, Center, VStack, Input, InputGroup, InputLeftElement } from '@chakra-ui/react'
import { FaSearch } from 'react-icons/fa'

const RepositoriesTab = () => {
  return (
    <Box>
      <VStack spacing={4} align="stretch">
        <InputGroup>
          <InputLeftElement pointerEvents="none">
            <FaSearch color="gray" />
          </InputLeftElement>
          <Input
            placeholder="Find a repository..."
            bg="#0d1117"
            border="1px"
            borderColor="#30363d"
            _hover={{ borderColor: '#58a6ff' }}
            _focus={{ borderColor: '#58a6ff', boxShadow: 'none' }}
          />
        </InputGroup>

        <Center
          py={20}
          border="1px"
          borderColor="#30363d"
          borderRadius="md"
          bg="#0d1117"
        >
          <VStack spacing={2}>
            <Text fontSize="lg" fontWeight="bold">
              Repositories
            </Text>
            <Text fontSize="sm" color="gray.400">
              This tab is functional but content will be loaded here
            </Text>
          </VStack>
        </Center>
      </VStack>
    </Box>
  )
}

export default RepositoriesTab
