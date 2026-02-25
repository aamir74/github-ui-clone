import { Box, VStack, Text, Link } from '@chakra-ui/react'
import PopularRepositories from './PopularRepositories'
import ContributionGraph from './ContributionGraph'
import ActivityOverview from './ActivityOverview'
import ContributionActivity from './ContributionActivity'

const OverviewTab = ({ username }) => {
  return (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Text fontSize="sm" color="gray.400" mb={4}>
          Popular repositories
        </Text>
        <PopularRepositories />
      </Box>

      <Box>
        <Text fontSize="md" fontWeight="bold" mb={4}>
          {new Date().getFullYear()} contributions in the last year
        </Text>
        <ContributionGraph username={username} />
      </Box>

      <Box>
        <ActivityOverview />
      </Box>

      <Box>
        <Text fontSize="md" fontWeight="bold" mb={4}>
          Contribution activity
        </Text>
        <ContributionActivity />
      </Box>

      <Box textAlign="center" py={4} borderTop="1px" borderColor="#30363d">
        <Link fontSize="sm" color="gray.400" href="#">
          Show more activity
        </Link>
      </Box>
    </VStack>
  )
}

export default OverviewTab
