import { Box } from '@chakra-ui/react'
import OverviewTab from './OverviewTab'
import RepositoriesTab from './RepositoriesTab'
import ProjectsTab from './ProjectsTab'
import PackagesTab from './PackagesTab'

const MainContent = ({ activeTab, username }) => {
  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab username={username} />
      case 'repositories':
        return <RepositoriesTab />
      case 'projects':
        return <ProjectsTab />
      case 'packages':
        return <PackagesTab />
      default:
        return <OverviewTab username={username} />
    }
  }

  return <Box>{renderTabContent()}</Box>
}

export default MainContent
