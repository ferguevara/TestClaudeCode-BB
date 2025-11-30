'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Navigation } from '@/components/layout/Navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Icon } from '@/components/ui/Icon'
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

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <ol className="flex items-center gap-2 text-gray-600 flex-wrap">
            <li>
              <Link href="/projects" className="hover:text-primary transition-colors flex items-center gap-1">
                <Icon name="home" size="sm" aria-hidden="true" />
                <span>Projects</span>
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" size="sm" className="text-gray-400" />
            </li>
            <li>
              <Link href="/projects" className="hover:text-primary transition-colors">
                2025 Campaign
              </Link>
            </li>
            <li aria-hidden="true">
              <Icon name="chevronRight" size="sm" className="text-gray-400" />
            </li>
            <li className="text-gray-900 font-medium" aria-current="page">
              {brand.name} - {config.market} - {config.category}
            </li>
          </ol>
        </nav>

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
              <div
                className="bg-[#fff3e0] border-l-4 border-[#ff9800] p-5 mb-6 rounded-r-lg shadow-sm"
                role="alert"
                aria-live="polite"
              >
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <Icon name="warning" size="lg" className="text-[#ff9800]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#e65100] mb-2">
                      Action Required: Address Feedback
                    </h3>
                    <p className="text-sm text-gray-700">
                      Bord Bia has provided feedback on{' '}
                      <strong>{questionsWithFeedback.length}</strong> question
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
                        <span className="font-semibold text-gray-900">
                          Question {index + 1}
                        </span>
                        {question.hasFeedback && (
                          <Badge variant="alert" icon={<Icon name="warning" size="sm" />}>
                            Feedback
                          </Badge>
                        )}
                      </div>
                      <div className="flex gap-3">
                        {!isEditing ? (
                          <>
                            <button
                              onClick={() => handleEdit(question)}
                              className="flex items-center gap-1 text-sm text-primary hover:text-primary-dark font-medium transition-colors"
                              aria-label={`Edit question ${index + 1}`}
                            >
                              <Icon name="pencil" size="sm" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => handleDelete(question.id)}
                              className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
                              aria-label={`Delete question ${index + 1}`}
                            >
                              <Icon name="trash" size="sm" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleSave(question.id)}
                              className="flex items-center gap-1 text-sm text-primary hover:text-primary-dark font-medium transition-colors"
                              aria-label={`Save question ${index + 1}`}
                            >
                              <Icon name="check" size="sm" aria-hidden="true" />
                              <span>Save</span>
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="text-sm text-gray-600 hover:text-gray-700 font-medium transition-colors"
                              aria-label="Cancel editing"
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
                      <div className="mt-4 pt-4 border-t-2 border-[#ff9800] bg-[#fff8f0] -mx-6 -mb-6 px-6 pb-6 rounded-b-lg">
                        <div className="flex items-start gap-3">
                          <Icon name="comment" className="text-[#ff9800] mt-0.5 flex-shrink-0" aria-label="Feedback" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-semibold text-sm text-[#e65100]">
                                Bord Bia Feedback
                              </span>
                              <span className="text-xs text-gray-500">
                                {getTimeAgo(feedback.createdAt)}
                              </span>
                            </div>
                            <p className="text-sm text-gray-800 leading-relaxed">{feedback.text}</p>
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
                className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-gray-600 hover:border-primary hover:text-primary transition-all duration-200 hover:bg-primary/5"
                aria-label="Add new research question"
              >
                <div className="flex items-center justify-center gap-2">
                  <Icon name="plus" size="md" aria-hidden="true" />
                  <span className="text-lg font-semibold">Add New Question</span>
                </div>
                <p className="text-sm mt-2">Add another research question for your brand</p>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
              <Link href={`/configurations/${config.id}/overview`}>
                <Button
                  variant="text"
                  leftIcon={<Icon name="chevronLeft" size="sm" />}
                  size="md"
                >
                  Back
                </Button>
              </Link>
              <div className="flex gap-3">
                <Button variant="secondary" size="md">
                  Save Progress
                </Button>
                <Button
                  variant="primary"
                  onClick={handleContinue}
                  rightIcon={<Icon name="chevronRight" size="sm" />}
                  size="md"
                >
                  Continue to Category
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
