export interface User {
  _id: string
  clerkId: string
  email: string
  username: string
  firstName: string
  lastName: string
  imageUrl: string
  bio?: string
  githubConnected: boolean
  linkedinConnected: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Skill {
  _id: string
  name: string
  description?: string
  level: 'beginner' | 'intermediate' | 'advanced'
  color: string
  order: number
}

export interface Project {
  _id: string
  title: string
  description: string
  link: string
  images: string[]
  source: 'github' | 'linkedin' | 'manual'
  skillId: string
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface Roadmap {
  _id: string
  userId: string
  skills: Skill[]
  projects: Project[]
  isPublic: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Post {
  _id: string
  userId: string
  content: string
  images?: string[]
  likes: string[]
  comments: Comment[]
  createdAt: Date
  updatedAt: Date
}

export interface Comment {
  _id: string
  userId: string
  content: string
  createdAt: Date
}

export interface Follow {
  _id: string
  followerId: string
  followingId: string
  createdAt: Date
}

