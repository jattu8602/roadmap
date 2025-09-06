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
import {
  Heart,
  MessageCircle,
  Share2,
  MapPin,
  Clock,
  Github,
  Linkedin,
} from 'lucide-react'
import Link from 'next/link'

// Mock data for demo
const mockPosts = [
  {
    id: 1,
    user: {
      name: 'Sarah Chen',
      username: 'sarahdev',
      avatar: '/api/placeholder/40/40',
      verified: true,
    },
    content:
      "Just completed my React to Next.js learning journey! 🚀 Here's my roadmap with all the projects I built along the way.",
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    projects: [
      {
        title: 'E-commerce Dashboard',
        type: 'github',
        image: '/api/placeholder/300/200',
      },
      {
        title: 'Portfolio Website',
        type: 'github',
        image: '/api/placeholder/300/200',
      },
    ],
    likes: 42,
    comments: 8,
    timeAgo: '2h ago',
  },
  {
    id: 2,
    user: {
      name: 'Alex Rodriguez',
      username: 'alexcodes',
      avatar: '/api/placeholder/40/40',
      verified: false,
    },
    content:
      'My 6-month journey from beginner to full-stack developer. Each skill represents weeks of learning and building!',
    skills: ['HTML/CSS', 'JavaScript', 'Node.js', 'MongoDB', 'Express'],
    projects: [
      {
        title: 'Task Management App',
        type: 'linkedin',
        image: '/api/placeholder/300/200',
      },
      {
        title: 'Weather API Integration',
        type: 'github',
        image: '/api/placeholder/300/200',
      },
    ],
    likes: 128,
    comments: 23,
    timeAgo: '4h ago',
  },
  {
    id: 3,
    user: {
      name: 'Maya Patel',
      username: 'mayabuilds',
      avatar: '/api/placeholder/40/40',
      verified: true,
    },
    content:
      'From design to development - my UI/UX to Frontend roadmap. Every project taught me something new!',
    skills: [
      'Figma',
      'Adobe XD',
      'React',
      'Framer Motion',
      'Styled Components',
    ],
    projects: [
      {
        title: 'Design System Library',
        type: 'github',
        image: '/api/placeholder/300/200',
      },
    ],
    likes: 89,
    comments: 15,
    timeAgo: '1d ago',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover Your Learning Path
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Explore community roadmaps, share your journey, and get inspired by
            others' learning paths
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              <Link href="/register" className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Start Your Roadmap</span>
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-blue-600"
            >
              <Link href="#posts">Explore Community</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Posts Feed */}
      <div id="posts" className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Community Roadmaps
            </h2>
            <p className="text-gray-600">
              See how others are building their skills and projects
            </p>
          </div>

          {mockPosts.map((post) => (
            <Card
              key={post.id}
              className="overflow-hidden hover:shadow-lg transition-shadow"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage
                        src={post.user.avatar}
                        alt={post.user.name}
                      />
                      <AvatarFallback>
                        {post.user.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center space-x-1">
                        <h3 className="font-semibold text-gray-900">
                          {post.user.name}
                        </h3>
                        {post.user.verified && (
                          <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        @{post.user.username}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {post.timeAgo}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-800">{post.content}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {post.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-blue-100 text-blue-800"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Projects */}
                {post.projects.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {post.projects.map((project, index) => (
                      <div
                        key={index}
                        className="relative group cursor-pointer"
                      >
                        <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                          <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                            {project.title}
                          </div>
                        </div>
                        <div className="absolute top-2 right-2">
                          {project.type === 'github' ? (
                            <Github className="h-5 w-5 text-gray-700 bg-white rounded-full p-1" />
                          ) : (
                            <Linkedin className="h-5 w-5 text-blue-600 bg-white rounded-full p-1" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-6">
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
                      <Heart className="h-5 w-5" />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
                      <MessageCircle className="h-5 w-5" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors">
                      <Share2 className="h-5 w-5" />
                      <span className="text-sm">Share</span>
                    </button>
                  </div>
                  <Button variant="ghost" size="sm">
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white border-t">
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Share Your Journey?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of learners sharing their roadmaps, projects, and
            inspiring others in their learning journey.
          </p>
          <Button size="lg" asChild>
            <Link href="/register">Create Your Roadmap</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
