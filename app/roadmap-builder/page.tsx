'use client'

import { useState } from 'react'
import Navigation from '@/components/navigation'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Plus,
  X,
  Save,
  Github,
  Linkedin,
  Upload,
  Trash2,
  GripVertical,
} from 'lucide-react'

interface Skill {
  id: string
  name: string
  order: number
  projects: Project[]
}

interface Project {
  id: string
  title: string
  description: string
  type: 'github' | 'linkedin' | 'manual'
  link: string
}

export default function RoadmapBuilder() {
  const [skills, setSkills] = useState<Skill[]>([
    {
      id: '1',
      name: 'HTML/CSS',
      order: 1,
      projects: [
        {
          id: '1',
          title: 'Portfolio Website',
          description: 'My first portfolio',
          type: 'github',
          link: '#',
        },
      ],
    },
    {
      id: '2',
      name: 'JavaScript',
      order: 2,
      projects: [],
    },
  ])

  const [newSkillName, setNewSkillName] = useState('')
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    link: '',
    type: 'manual' as const,
  })
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null)

  const addSkill = () => {
    if (!newSkillName.trim()) return

    const newSkill: Skill = {
      id: Date.now().toString(),
      name: newSkillName.trim(),
      order: skills.length + 1,
      projects: [],
    }

    setSkills([...skills, newSkill])
    setNewSkillName('')
  }

  const removeSkill = (skillId: string) => {
    setSkills(skills.filter((skill) => skill.id !== skillId))
  }

  const addProject = (skillId: string) => {
    if (!newProject.title.trim()) return

    const project: Project = {
      id: Date.now().toString(),
      title: newProject.title.trim(),
      description: newProject.description.trim(),
      type: newProject.type,
      link: newProject.link.trim(),
    }

    setSkills(
      skills.map((skill) =>
        skill.id === skillId
          ? { ...skill, projects: [...skill.projects, project] }
          : skill
      )
    )

    setNewProject({ title: '', description: '', link: '', type: 'manual' })
    setSelectedSkillId(null)
  }

  const removeProject = (skillId: string, projectId: string) => {
    setSkills(
      skills.map((skill) =>
        skill.id === skillId
          ? {
              ...skill,
              projects: skill.projects.filter((p) => p.id !== projectId),
            }
          : skill
      )
    )
  }

  const saveRoadmap = () => {
    // In real app, save to database
    console.log('Saving roadmap:', skills)
    alert('Roadmap saved successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Roadmap Builder
              </h1>
              <p className="text-gray-600">
                Create and customize your learning roadmap
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={saveRoadmap}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={saveRoadmap}>
                <Upload className="h-4 w-4 mr-2" />
                Publish
              </Button>
            </div>
          </div>

          {/* Add New Skill */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Add New Skill</CardTitle>
              <CardDescription>
                Add a skill to your learning roadmap
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <Input
                    placeholder="e.g., React, Python, Node.js..."
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  />
                </div>
                <Button onClick={addSkill} disabled={!newSkillName.trim()}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Skill
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Roadmap Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Your Learning Timeline</CardTitle>
              <CardDescription>
                Drag to reorder skills and add projects to each
              </CardDescription>
            </CardHeader>
            <CardContent>
              {skills.length > 0 ? (
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                  <div className="space-y-6">
                    {skills.map((skill, index) => (
                      <div
                        key={skill.id}
                        className="relative flex items-start space-x-4"
                      >
                        {/* Timeline Node */}
                        <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-white border-4 border-blue-500 rounded-full">
                          <span className="text-sm font-bold text-blue-600">
                            {index + 1}
                          </span>
                        </div>

                        {/* Skill Card */}
                        <div className="flex-1 min-w-0">
                          <div className="bg-white rounded-lg border p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-3">
                                <GripVertical className="h-5 w-5 text-gray-400 cursor-move" />
                                <h3 className="text-xl font-semibold text-gray-900">
                                  {skill.name}
                                </h3>
                                <Badge variant="outline">
                                  {skill.projects.length} project
                                  {skill.projects.length !== 1 ? 's' : ''}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() =>
                                        setSelectedSkillId(skill.id)
                                      }
                                    >
                                      <Plus className="h-4 w-4 mr-1" />
                                      Add Project
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent>
                                    <DialogHeader>
                                      <DialogTitle>
                                        Add Project to {skill.name}
                                      </DialogTitle>
                                      <DialogDescription>
                                        Add a project from GitHub, LinkedIn, or
                                        create manually
                                      </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                      <div className="grid grid-cols-3 gap-2">
                                        <Button
                                          variant={
                                            newProject.type === 'github'
                                              ? 'default'
                                              : 'outline'
                                          }
                                          size="sm"
                                          onClick={() =>
                                            setNewProject((prev) => ({
                                              ...prev,
                                              type: 'github',
                                            }))
                                          }
                                        >
                                          <Github className="h-4 w-4 mr-1" />
                                          GitHub
                                        </Button>
                                        <Button
                                          variant={
                                            newProject.type === 'linkedin'
                                              ? 'default'
                                              : 'outline'
                                          }
                                          size="sm"
                                          onClick={() =>
                                            setNewProject((prev) => ({
                                              ...prev,
                                              type: 'linkedin',
                                            }))
                                          }
                                        >
                                          <Linkedin className="h-4 w-4 mr-1" />
                                          LinkedIn
                                        </Button>
                                        <Button
                                          variant={
                                            newProject.type === 'manual'
                                              ? 'default'
                                              : 'outline'
                                          }
                                          size="sm"
                                          onClick={() =>
                                            setNewProject((prev) => ({
                                              ...prev,
                                              type: 'manual',
                                            }))
                                          }
                                        >
                                          Manual
                                        </Button>
                                      </div>

                                      <div className="space-y-3">
                                        <div>
                                          <Label htmlFor="title">
                                            Project Title
                                          </Label>
                                          <Input
                                            id="title"
                                            placeholder="e.g., Todo App, Portfolio Website"
                                            value={newProject.title}
                                            onChange={(e) =>
                                              setNewProject((prev) => ({
                                                ...prev,
                                                title: e.target.value,
                                              }))
                                            }
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="description">
                                            Description
                                          </Label>
                                          <Input
                                            id="description"
                                            placeholder="Brief description of the project"
                                            value={newProject.description}
                                            onChange={(e) =>
                                              setNewProject((prev) => ({
                                                ...prev,
                                                description: e.target.value,
                                              }))
                                            }
                                          />
                                        </div>
                                        <div>
                                          <Label htmlFor="link">Link</Label>
                                          <Input
                                            id="link"
                                            placeholder="https://..."
                                            value={newProject.link}
                                            onChange={(e) =>
                                              setNewProject((prev) => ({
                                                ...prev,
                                                link: e.target.value,
                                              }))
                                            }
                                          />
                                        </div>
                                      </div>

                                      <div className="flex justify-end space-x-2">
                                        <Button
                                          variant="outline"
                                          onClick={() =>
                                            setSelectedSkillId(null)
                                          }
                                        >
                                          Cancel
                                        </Button>
                                        <Button
                                          onClick={() => addProject(skill.id)}
                                          disabled={!newProject.title.trim()}
                                        >
                                          Add Project
                                        </Button>
                                      </div>
                                    </div>
                                  </DialogContent>
                                </Dialog>

                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => removeSkill(skill.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>

                            {/* Projects */}
                            {skill.projects.length > 0 && (
                              <div className="space-y-2">
                                {skill.projects.map((project) => (
                                  <div
                                    key={project.id}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                  >
                                    <div className="flex items-center space-x-3">
                                      {project.type === 'github' && (
                                        <Github className="h-4 w-4 text-gray-700" />
                                      )}
                                      {project.type === 'linkedin' && (
                                        <Linkedin className="h-4 w-4 text-blue-600" />
                                      )}
                                      {project.type === 'manual' && (
                                        <div className="h-4 w-4 bg-gray-400 rounded-full" />
                                      )}
                                      <div>
                                        <h4 className="font-medium text-gray-900">
                                          {project.title}
                                        </h4>
                                        <p className="text-sm text-gray-600">
                                          {project.description}
                                        </p>
                                      </div>
                                    </div>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() =>
                                        removeProject(skill.id, project.id)
                                      }
                                      className="text-red-600 hover:text-red-700"
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>
                                ))}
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
                  <Plus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No skills added yet
                  </h3>
                  <p className="text-gray-600">
                    Start by adding your first skill above
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
