import { Box, Text, Center, VStack } from '@chakra-ui/react'

const PackagesTab = () => {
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
            Packages
          </Text>
          <Text fontSize="sm" color="gray.400" textAlign="center" maxW="md">
            This tab is functional. Host and manage packages alongside your code.
          </Text>
        </VStack>
      </Center>
    </Box>
  )
}

export default PackagesTab
