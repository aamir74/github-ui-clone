import { Box, Container, Flex, Input, InputGroup, InputLeftElement, Tab, TabList, Tabs, HStack, IconButton } from '@chakra-ui/react'
import { FaGithub, FaPlus, FaBell, FaSearch } from 'react-icons/fa'

const Header = ({ activeTab, setActiveTab, username }) => {
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'repositories', label: 'Repositories' },
    { id: 'projects', label: 'Projects' },
    { id: 'packages', label: 'Packages' },
  ]

  const getTabIndex = () => {
    return tabs.findIndex(tab => tab.id === activeTab)
  }

  const handleTabChange = (index) => {
    setActiveTab(tabs[index].id)
  }

  return (
    <Box bg="#161b22" borderBottom="1px" borderColor="#30363d">
      <Container maxW="container.xl">
        <Flex align="center" justify="space-between" h="60px">
          <HStack spacing={4}>
            <FaGithub size={32} />
            <InputGroup w="300px" size="sm">
              <InputLeftElement pointerEvents="none">
                <FaSearch color="gray" />
              </InputLeftElement>
              <Input
                placeholder="Type / to search"
                bg="#0d1117"
                border="1px"
                borderColor="#30363d"
                _hover={{ borderColor: '#58a6ff' }}
                _focus={{ borderColor: '#58a6ff', boxShadow: 'none' }}
              />
            </InputGroup>
          </HStack>
          <HStack spacing={4}>
            <IconButton
              icon={<FaPlus />}
              size="sm"
              variant="ghost"
              color="white"
              _hover={{ bg: '#30363d' }}
            />
            <IconButton
              icon={<FaBell />}
              size="sm"
              variant="ghost"
              color="white"
              _hover={{ bg: '#30363d' }}
            />
            <Box
              w={8}
              h={8}
              borderRadius="50%"
              bg="gray.600"
              border="1px"
              borderColor="#30363d"
            />
          </HStack>
        </Flex>
      </Container>

      <Container maxW="container.xl">
        <Tabs index={getTabIndex()} onChange={handleTabChange} variant="unstyled">
          <TabList borderBottom="none">
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                color="gray.400"
                _selected={{
                  color: 'white',
                  borderBottom: '2px solid #f78166',
                }}
                _hover={{ color: 'white' }}
                pb={3}
                fontSize="14px"
              >
                {tab.label}
              </Tab>
            ))}
          </TabList>
        </Tabs>
      </Container>
    </Box>
  )
}

export default Header
