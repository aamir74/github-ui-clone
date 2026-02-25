import { Box, Grid, Text, HStack, VStack } from '@chakra-ui/react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const ActivityOverview = () => {
  const mockData = [
    { name: 'Jan', commits: 0, repos: 0 },
    { name: 'Feb', commits: 0, repos: 0 },
    { name: 'Mar', commits: 0, repos: 0 },
    { name: 'Apr', commits: 0, repos: 0 },
    { name: 'May', commits: 12, repos: 2 },
    { name: 'Jun', commits: 8, repos: 1 },
    { name: 'Jul', commits: 15, repos: 3 },
    { name: 'Aug', commits: 5, repos: 1 },
    { name: 'Sep', commits: 20, repos: 4 },
    { name: 'Oct', commits: 10, repos: 2 },
    { name: 'Nov', commits: 18, repos: 3 },
    { name: 'Dec', commits: 7, repos: 1 },
  ]

  const stats = [
    { label: 'Total Commits', value: '345', color: '#39d353' },
    { label: 'Pull Requests', value: '23', color: '#58a6ff' },
    { label: 'Issues', value: '12', color: '#f85149' },
    { label: 'Code Reviews', value: '45', color: '#a371f7' },
  ]

  return (
    <Box border="1px" borderColor="#30363d" borderRadius="md" p={4} bg="#0d1117">
      <Text fontSize="sm" fontWeight="bold" mb={4}>
        Activity overview
      </Text>

      <Grid templateColumns={{ base: '1fr', md: 'repeat(4, 1fr)' }} gap={4} mb={4}>
        {stats.map((stat, index) => (
          <VStack key={index} align="start" spacing={1}>
            <Text fontSize="2xl" fontWeight="bold" color={stat.color}>
              {stat.value}
            </Text>
            <Text fontSize="xs" color="gray.400">
              {stat.label}
            </Text>
          </VStack>
        ))}
      </Grid>

      <Box h="200px" mt={4}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
            <XAxis
              dataKey="name"
              stroke="#8b949e"
              tick={{ fill: '#8b949e', fontSize: 12 }}
            />
            <YAxis stroke="#8b949e" tick={{ fill: '#8b949e', fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#161b22',
                border: '1px solid #30363d',
                borderRadius: '6px',
                color: '#c9d1d9',
              }}
            />
            <Bar dataKey="commits" fill="#39d353" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  )
}

export default ActivityOverview
