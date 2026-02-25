import { useState, useEffect } from 'react'
import { Box, Container, Flex, useColorModeValue } from '@chakra-ui/react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import axios from 'axios'

function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  const username = 'shreeramk' // As per requirement

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`https://api.github.com/users/${username}`)
        setUserData(response.data)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching user data:', error)
        setLoading(false)
      }
    }

    fetchUserData()
  }, [])

  const bgColor = useColorModeValue('#0d1117', '#0d1117')

  return (
    <Box bg={bgColor} minH="100vh" color="white">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} username={username} />
      <Container maxW="container.xl" pt={4}>
        <Flex direction={{ base: 'column', md: 'row' }} gap={6}>
          <Box w={{ base: '100%', md: '300px' }} flexShrink={0}>
            <Sidebar userData={userData} loading={loading} />
          </Box>
          <Box flex={1}>
            <MainContent activeTab={activeTab} username={username} />
          </Box>
        </Flex>
      </Container>
    </Box>
  )
}

export default App
