import { SimpleGrid, Box, Text, HStack, Badge, Link } from '@chakra-ui/react'
import { FaStar } from 'react-icons/fa'

const PopularRepositories = () => {
  const mockRepositories = [
    {
      name: 'ConvolutionalNeuralNetwork_ImageClassification',
      description: 'A notebook project on google colaboratory',
      language: 'Jupyter Notebook',
      stars: 0,
    },
    {
      name: 'shreeramk.github.io',
      description: null,
      language: 'HTML',
      stars: 0,
    },
    {
      name: 'Netapp',
      description: 'A simple project progress tracker',
      language: 'JavaScript',
      stars: 0,
    },
    {
      name: 'node-stream-logger',
      description: 'An efficient logging tool to a console or a remote file 🔥',
      language: 'JavaScript',
      stars: 0,
    },
    {
      name: 'node-stream-3',
      description: 'Node stream module to start logging to a remote file',
      language: 'JavaScript',
      stars: 0,
    },
    {
      name: 'node-stream-2',
      description: 'An efficient logging tool to a console or a remote file 🔥',
      language: 'JavaScript',
      stars: 0,
    },
  ]

  const getLanguageColor = (language) => {
    const colors = {
      'Jupyter Notebook': '#DA5B0B',
      HTML: '#e34c26',
      JavaScript: '#f1e05a',
    }
    return colors[language] || '#8b949e'
  }

  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
      {mockRepositories.map((repo, index) => (
        <Box
          key={index}
          p={4}
          border="1px"
          borderColor="#30363d"
          borderRadius="md"
          bg="#0d1117"
          _hover={{ borderColor: '#8b949e' }}
        >
          <Link
            href="#"
            color="#58a6ff"
            fontWeight="bold"
            fontSize="sm"
            _hover={{ textDecoration: 'underline' }}
          >
            {repo.name}
          </Link>
          {repo.description && (
            <Text fontSize="xs" color="gray.400" mt={2} mb={3}>
              {repo.description}
            </Text>
          )}
          <HStack spacing={3} mt={repo.description ? 0 : 3}>
            {repo.language && (
              <HStack spacing={1}>
                <Box
                  w={3}
                  h={3}
                  borderRadius="50%"
                  bg={getLanguageColor(repo.language)}
                />
                <Text fontSize="xs" color="gray.400">
                  {repo.language}
                </Text>
              </HStack>
            )}
            <HStack spacing={1}>
              <FaStar size={12} color="#8b949e" />
              <Text fontSize="xs" color="gray.400">
                {repo.stars}
              </Text>
            </HStack>
          </HStack>
        </Box>
      ))}
    </SimpleGrid>
  )
}

export default PopularRepositories
