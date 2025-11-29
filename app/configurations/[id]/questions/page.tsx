'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { ConfigSidebar } from '@/components/config/ConfigSidebar'
import { configurations, brands, questions, feedbacks } from '@/lib/mockData'

export default function QuestionsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const config = configurations.find(c => c.id === params.id)
  const brand = config ? brands.find(b => b.id === config.brandId) : null
  const configQuestions = questions.filter(q => q.configurationId === params.id)

  const [questionList, setQuestionList] = useState(configQuestions)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editText, setEditText] = useState('')

  if (!config || !brand) {
    return <div>Configuration not found</div>
  }

  const questionsWithFeedback = questionList.filter(q => q.hasFeedback)
  const hasFeedback = questionsWithFeedback.length > 0

  const handleEdit = (question: any) => {
    setEditingId(question.id)
    setEditText(question.text)
  }

  const handleSave = (questionId: string) => {
    setQuestionList(prev =>
      prev.map(q => (q.id === questionId ? { ...q, text: editText } : q))
    )
    setEditingId(null)
    setEditText('')
  }

  const handleDelete = (questionId: string) => {
    setQuestionList(prev => prev.filter(q => q.id !== questionId))
  }

  const handleAddQuestion = () => {
    const newQuestion = {
      id: `q-${Date.now()}`,
      configurationId: params.id,
      text: 'New question',
      order: questionList.length + 1,
      hasFeedback: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setQuestionList([...questionList, newQuestion])
    setEditingId(newQuestion.id)
    setEditText(newQuestion.text)
  }

  const handleContinue = () => {
    router.push(`/configurations/${config.id}/category`)
  }

  const getQuestionFeedback = (questionId: string) => {
    return feedbacks.find(f => f.questionId === questionId)
  }

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))

    if (diffInDays === 0) return 'today'
    if (diffInDays === 1) return '1 day ago'
    return `${diffInDays} days ago`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <div className="mb-6 text-sm text-gray-600">
          <Link href="/projects" className="hover:text-primary">Projects</Link>
          <span className="mx-2">›</span>
          <Link href="/projects" className="hover:text-primary">2025 Campaign</Link>
          <span className="mx-2">›</span>
          <span className="text-gray-900">{brand.name} - {config.market} - {config.category}</span>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ConfigSidebar config={config} brand={brand} />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold mb-2">Research Questions</h2>
            <p className="text-gray-600 mb-8">
              Add and manage custom research questions to gather insights about your brand
            </p>

            {/* Feedback Alert Banner */}
            {hasFeedback && (
              <div className="bg-[#fff3e0] border-l-4 border-[#ff9800] p-4 mb-6 rounded-r-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-[#ff9800]">
                      Action Required: Address Feedback
                    </h3>
                    <p className="text-sm text-gray-700 mt-1">
                      Bord Bia has provided feedback on {questionsWithFeedback.length} question
                      {questionsWithFeedback.length > 1 ? 's' : ''}. Please review and update the
                      questions below before resubmitting.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Questions List */}
            <div className="space-y-4 mb-6">
              {questionList.map((question, index) => {
                const feedback = getQuestionFeedback(question.id)
                const isEditing = editingId === question.id

                return (
                  <Card
                    key={question.id}
                    className={question.hasFeedback ? 'border-2 border-[#ff9800] bg-[#fff8f0]' : ''}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-700">
                          Question {index + 1}
                        </span>
                        {question.hasFeedback && (
                          <Badge variant="alert">Feedback</Badge>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {!isEditing ? (
                          <>
                            <button
                              onClick={() => handleEdit(question)}
                              className="text-sm text-primary hover:text-primary-dark font-medium"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(question.id)}
                              className="text-sm text-red-600 hover:text-red-700 font-medium"
                            >
                              Delete
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleSave(question.id)}
                              className="text-sm text-primary hover:text-primary-dark font-medium"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="text-sm text-gray-600 hover:text-gray-700 font-medium"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {isEditing ? (
                      <textarea
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        className="w-full border-2 border-gray-300 rounded-md px-4 py-3 focus:border-primary focus:outline-none"
                        rows={3}
                      />
                    ) : (
                      <p className="text-gray-800 mb-3">{question.text}</p>
                    )}

                    {/* Feedback Section */}
                    {feedback && question.hasFeedback && (
                      <div className="mt-4 pt-4 border-t-2 border-[#ff9800]">
                        <div className="flex items-start">
                          <span className="text-xl mr-2">💬</span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm text-[#ff9800]">
                                Bord Bia Feedback
                              </span>
                              <span className="text-xs text-gray-500">
                                • {getTimeAgo(feedback.createdAt)}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700">{feedback.text}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                )
              })}

              {/* Add New Question */}
              <button
                onClick={handleAddQuestion}
                className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-primary hover:text-primary transition-colors"
              >
                <span className="text-lg font-semibold">+ Add New Question</span>
                <p className="text-sm mt-1">Add another research question for your brand</p>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center">
              <Link href={`/configurations/${config.id}/overview`}>
                <Button variant="text">← Back</Button>
              </Link>
              <div className="flex gap-3">
                <Button variant="secondary">Save Progress</Button>
                <Button variant="primary" onClick={handleContinue}>
                  Continue to Category →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
