import { redirect } from 'next/navigation'
import { auth } from '@clerk/nextjs/server'
import Navigation from '@/components/navigation'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  MapPin,
  Github,
  Linkedin,
  Plus,
  Calendar,
  ExternalLink,
} from 'lucide-react'
import Link from 'next/link'

export default async function ProfilePage() {
  const { userId } = await auth()

  if (!userId) {
    redirect('/login')
  }

  // Mock user data - in real app, fetch from database
  const userData = {
    name: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com',
    bio: 'Full-stack developer passionate about creating amazing user experiences. Currently learning AI/ML to expand my skillset.',
    avatar: '/api/placeholder/80/80',
    joinedAt: '2024-01-15',
    githubConnected: true,
    linkedinConnected: false,
    roadmap: [
      {
        id: 1,
        skill: 'HTML/CSS',
        order: 1,
        projects: [
          {
            title: 'Personal Portfolio',
            type: 'github',
            link: '#',
            description:
              'My first portfolio website built with vanilla HTML/CSS',
          },
          {
            title: 'Landing Page Design',
            type: 'linkedin',
            link: '#',
            description: 'Responsive landing page for a local business',
          },
        ],
      },
      {
        id: 2,
        skill: 'JavaScript',
        order: 2,
        projects: [
          {
            title: 'Todo App',
            type: 'github',
            link: '#',
            description: 'Interactive todo application with local storage',
          },
          {
            title: 'Weather App',
            type: 'github',
            link: '#',
            description: 'Weather app using OpenWeather API',
          },
        ],
      },
      {
        id: 3,
        skill: 'React',
        order: 3,
        projects: [
          {
            title: 'E-commerce Dashboard',
            type: 'github',
            link: '#',
            description: 'Admin dashboard for managing products and orders',
          },
        ],
      },
      {
        id: 4,
        skill: 'Next.js',
        order: 4,
        projects: [],
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Header */}
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={userData.avatar} alt={userData.name} />
                  <AvatarFallback className="text-2xl">
                    {userData.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900">
                        {userData.name}
                      </h1>
                      <p className="text-gray-600">@{userData.username}</p>
                    </div>
                    <div className="flex space-x-2 mt-4 sm:mt-0">
                      <Button variant="outline" size="sm">
                        Edit Profile
                      </Button>
                      <Button size="sm">Share Profile</Button>
                    </div>
                  </div>

                  <p className="text-gray-700 mt-4">{userData.bio}</p>

                  <div className="flex items-center space-x-4 mt-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Joined{' '}
                        {new Date(userData.joinedAt).toLocaleDateString(
                          'en-US',
                          { month: 'long', year: 'numeric' }
                        )}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Github
                        className={`h-4 w-4 ${
                          userData.githubConnected
                            ? 'text-green-600'
                            : 'text-gray-400'
                        }`}
                      />
                      <span>
                        GitHub{' '}
                        {userData.githubConnected
                          ? 'Connected'
                          : 'Not Connected'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Linkedin
                        className={`h-4 w-4 ${
                          userData.linkedinConnected
                            ? 'text-blue-600'
                            : 'text-gray-400'
                        }`}
                      />
                      <span>
                        LinkedIn{' '}
                        {userData.linkedinConnected
                          ? 'Connected'
                          : 'Not Connected'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Roadmap Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <span>My Learning Roadmap</span>
                  </CardTitle>
                  <CardDescription>
                    Track your learning journey and showcase your projects
                  </CardDescription>
                </div>
                <Button asChild>
                  <Link href="/roadmap-builder">
                    <Plus className="h-4 w-4 mr-2" />
                    Edit Roadmap
                  </Link>
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              {userData.roadmap.length > 0 ? (
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                  <div className="space-y-8">
                    {userData.roadmap.map((skill, index) => (
                      <div
                        key={skill.id}
                        className="relative flex items-start space-x-4"
                      >
                        {/* Timeline Node */}
                        <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-white border-4 border-blue-500 rounded-full">
                          <span className="text-sm font-bold text-blue-600">
                            {skill.order}
                          </span>
                        </div>

                        {/* Skill Content */}
                        <div className="flex-1 min-w-0">
                          <div className="bg-white rounded-lg border p-6">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-xl font-semibold text-gray-900">
                                {skill.skill}
                              </h3>
                              <Badge
                                variant={
                                  skill.projects.length > 0
                                    ? 'default'
                                    : 'secondary'
                                }
                              >
                                {skill.projects.length > 0
                                  ? 'Completed'
                                  : 'In Progress'}
                              </Badge>
                            </div>

                            {skill.projects.length > 0 ? (
                              <div className="space-y-3">
                                <h4 className="font-medium text-gray-700">
                                  Projects:
                                </h4>
                                {skill.projects.map((project, projectIndex) => (
                                  <div
                                    key={projectIndex}
                                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                                  >
                                    <div className="flex-shrink-0 mt-1">
                                      {project.type === 'github' ? (
                                        <Github className="h-5 w-5 text-gray-700" />
                                      ) : (
                                        <Linkedin className="h-5 w-5 text-blue-600" />
                                      )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-center space-x-2">
                                        <h5 className="font-medium text-gray-900">
                                          {project.title}
                                        </h5>
                                        <ExternalLink className="h-4 w-4 text-gray-400" />
                                      </div>
                                      <p className="text-sm text-gray-600 mt-1">
                                        {project.description}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="text-center py-8 text-gray-500">
                                <Plus className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                                <p>No projects added yet</p>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="mt-2"
                                >
                                  Add Project
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No roadmap created yet
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start building your learning roadmap to showcase your skills
                    and projects.
                  </p>
                  <Button asChild>
                    <Link href="/roadmap-builder">
                      <Plus className="h-4 w-4 mr-2" />
                      Create Your Roadmap
                    </Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <Github className="h-8 w-8 text-gray-700 mx-auto mb-2" />
                <CardTitle className="text-lg">Connect GitHub</CardTitle>
                <CardDescription>
                  Import your repositories automatically
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <Linkedin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Connect LinkedIn</CardTitle>
                <CardDescription>
                  Showcase your professional posts
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <Plus className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Add Manually</CardTitle>
                <CardDescription>Create custom project entries</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
