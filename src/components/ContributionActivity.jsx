import { Box, VStack, HStack, Text, Link, Divider } from '@chakra-ui/react'
import { FaCodeBranch, FaGitAlt } from 'react-icons/fa'

const ContributionActivity = () => {
  const activities = [
    {
      month: 'January 2025',
      items: [
        {
          type: 'commits',
          repo: 'shreeramk/node-stream-logger',
          count: 15,
          description: 'Created 15 commits in 2 repositories',
          details: [
            'shreeramk/node-stream-logger - 10 commits',
            'shreeramk/Netapp - 5 commits',
          ],
        },
      ],
    },
    {
      month: 'December 2024',
      items: [
        {
          type: 'commits',
          repo: 'shreeramk/node-stream-2',
          count: 8,
          description: 'Created 8 commits in 1 repository',
          details: ['shreeramk/node-stream-2 - 8 commits'],
        },
        {
          type: 'opened',
          repo: 'shreeramk/node-stream-3',
          count: 2,
          description: 'Opened 2 pull requests in 1 repository',
          details: ['shreeramk/node-stream-3 - 2 pull requests'],
        },
      ],
    },
  ]

  return (
    <VStack align="stretch" spacing={6}>
      {activities.map((monthActivity, monthIndex) => (
        <Box key={monthIndex}>
          <Text fontSize="sm" fontWeight="bold" color="gray.400" mb={3}>
            {monthActivity.month}
          </Text>

          <VStack align="stretch" spacing={4}>
            {monthActivity.items.map((activity, activityIndex) => (
              <Box key={activityIndex}>
                <HStack spacing={3} mb={2}>
                  <Box
                    w={8}
                    h={8}
                    borderRadius="50%"
                    bg="#21262d"
                    border="1px"
                    borderColor="#30363d"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <FaGitAlt color="#8b949e" size={16} />
                  </Box>
                  <VStack align="start" spacing={0} flex={1}>
                    <Text fontSize="sm" fontWeight="bold">
                      {activity.description}
                    </Text>
                    <VStack align="start" spacing={1} mt={2}>
                      {activity.details.map((detail, detailIndex) => (
                        <HStack key={detailIndex} spacing={2}>
                          <FaCodeBranch color="#8b949e" size={12} />
                          <Text fontSize="xs" color="gray.400">
                            {detail}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>
                  </VStack>
                </HStack>
                {activityIndex < monthActivity.items.length - 1 && (
                  <Divider borderColor="#30363d" mt={4} />
                )}
              </Box>
            ))}
          </VStack>

          {monthIndex < activities.length - 1 && (
            <Divider borderColor="#30363d" mt={6} />
          )}
        </Box>
      ))}
    </VStack>
  )
}

export default ContributionActivity
