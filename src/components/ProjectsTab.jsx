import { Box, Text, Center, VStack, Button } from '@chakra-ui/react'

const ProjectsTab = () => {
  return (
    <Box>
      <Center
        py={20}
        border="1px"
        borderColor="#30363d"
        borderRadius="md"
        bg="#0d1117"
      >
        <VStack spacing={4}>
          <Text fontSize="lg" fontWeight="bold">
            Projects
          </Text>
          <Text fontSize="sm" color="gray.400" textAlign="center" maxW="md">
            This tab is functional. Projects help you organize and prioritize your work.
          </Text>
          <Button
            size="sm"
            bg="#238636"
            color="white"
            _hover={{ bg: '#2ea043' }}
          >
            New project
          </Button>
        </VStack>
      </Center>
    </Box>
  )
}

export default ProjectsTab
