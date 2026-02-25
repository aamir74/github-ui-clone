import { useState, useEffect } from 'react'
import { Box, Text, HStack, VStack, Grid, Tooltip, Spinner, Center } from '@chakra-ui/react'
import axios from 'axios'

const ContributionGraph = ({ username }) => {
  const [contributions, setContributions] = useState([])
  const [loading, setLoading] = useState(true)
  const [totalContributions, setTotalContributions] = useState(0)

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        // GitHub doesn't have a direct API for contributions, so we'll generate mock data
        // In a real implementation, you would use GitHub GraphQL API or scrape the data
        const mockData = generateMockContributions()
        setContributions(mockData)
        setTotalContributions(mockData.reduce((sum, day) => sum + day.count, 0))
        setLoading(false)
      } catch (error) {
        console.error('Error fetching contributions:', error)
        setLoading(false)
      }
    }

    fetchContributions()
  }, [username])

  const generateMockContributions = () => {
    const data = []
    const today = new Date()
    const daysToGenerate = 365

    for (let i = daysToGenerate - 1; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)

      // Random contribution count (weighted towards lower numbers)
      const random = Math.random()
      let count = 0
      if (random < 0.3) count = 0
      else if (random < 0.6) count = Math.floor(Math.random() * 5) + 1
      else if (random < 0.85) count = Math.floor(Math.random() * 10) + 5
      else count = Math.floor(Math.random() * 20) + 10

      data.push({
        date: date.toISOString().split('T')[0],
        count,
        level: getLevel(count),
      })
    }
    return data
  }

  const getLevel = (count) => {
    if (count === 0) return 0
    if (count < 5) return 1
    if (count < 10) return 2
    if (count < 15) return 3
    return 4
  }

  const getColor = (level) => {
    const colors = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353']
    return colors[level]
  }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  if (loading) {
    return (
      <Center py={10}>
        <Spinner color="green.500" />
      </Center>
    )
  }

  // Organize contributions by weeks
  const weeks = []
  let currentWeek = []

  // Find the day of week for the first contribution
  const firstDate = new Date(contributions[0]?.date)
  const firstDayOfWeek = firstDate.getDay()

  // Add empty cells for days before the first date
  for (let i = 0; i < firstDayOfWeek; i++) {
    currentWeek.push(null)
  }

  contributions.forEach((day) => {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  })

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null)
    }
    weeks.push(currentWeek)
  }

  return (
    <Box>
      <Box overflowX="auto" pb={4}>
        <HStack align="start" spacing={1}>
          {/* Day labels */}
          <VStack spacing={1} pt={5} pr={2}>
            {days.map((day, index) => (
              <Box key={day} h="10px" fontSize="9px" color="gray.500">
                {index % 2 === 1 ? day : ''}
              </Box>
            ))}
          </VStack>

          {/* Contribution grid */}
          <Box>
            <HStack spacing={1} align="start">
              {weeks.map((week, weekIndex) => (
                <VStack key={weekIndex} spacing={1}>
                  {week.map((day, dayIndex) => (
                    <Tooltip
                      key={dayIndex}
                      label={day ? `${day.count} contributions on ${day.date}` : ''}
                      hasArrow
                      bg="gray.700"
                      fontSize="xs"
                    >
                      <Box
                        w="10px"
                        h="10px"
                        bg={day ? getColor(day.level) : 'transparent'}
                        border="1px"
                        borderColor="#1b1f23"
                        borderRadius="2px"
                        cursor={day ? 'pointer' : 'default'}
                        _hover={day ? { outline: '2px solid rgba(255,255,255,0.3)' } : {}}
                      />
                    </Tooltip>
                  ))}
                </VStack>
              ))}
            </HStack>
          </Box>
        </HStack>
      </Box>

      <HStack justify="space-between" mt={2}>
        <HStack fontSize="xs" color="gray.500" spacing={2}>
          <Text>Less</Text>
          <HStack spacing={1}>
            {[0, 1, 2, 3, 4].map((level) => (
              <Box
                key={level}
                w="10px"
                h="10px"
                bg={getColor(level)}
                border="1px"
                borderColor="#1b1f23"
                borderRadius="2px"
              />
            ))}
          </HStack>
          <Text>More</Text>
        </HStack>
      </HStack>
    </Box>
  )
}

export default ContributionGraph
