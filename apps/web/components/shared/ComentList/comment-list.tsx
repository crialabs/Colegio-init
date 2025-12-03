"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@kit/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@kit/ui/tabs"
import { Badge } from "@kit/ui/badge"
import { Skeleton } from "@kit/ui/skeleton"
import { MessageCircle, Flag, CheckCircle, Clock } from "lucide-react"
import { CommentItem } from "./comment-item"
import { CommentForm } from "./comment-form"

interface CommentListProps {
  lessonId?: string
  courseId?: string
  currentUserId: string
  currentUserRole: "student" | "teacher" | "admin"
  isModerationView?: boolean
  showForm?: boolean
}

export function CommentList({
  lessonId,
  courseId,
  currentUserId,
  currentUserRole,
  isModerationView = false,
  showForm = true,
}: CommentListProps) {
  const [activeTab, setActiveTab] = useState("all")

  const { data: comments, isLoading } = useQuery({
    queryKey: ["comments", { lessonId, courseId, moderation: isModerationView }],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (lessonId) params.set("lessonId", lessonId)
      if (courseId) params.set("courseId", courseId)
      if (isModerationView) params.set("moderation", "true")

      const response = await fetch(`/api/portal/comments?${params}`)
      if (!response.ok) throw new Error("Erro ao carregar comentários")
      return response.json()
    },
  })

  const allComments = comments?.items || []
  const approvedComments = allComments.filter((c: any) => c.approved && !c.flagged)
  const flaggedComments = allComments.filter((c: any) => c.flagged)
  const pendingComments = allComments.filter((c: any) => !c.approved && !c.flagged)

  const getCommentsForTab = (tab: string) => {
    switch (tab) {
      case "approved":
        return approvedComments
      case "flagged":
        return flaggedComments
      case "pending":
        return pendingComments
      default:
        return allComments
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Skeleton className="h-8 w-8 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {isModerationView && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Moderação de Comentários
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold">{allComments.length}</div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{approvedComments.length}</div>
                <div className="text-sm text-muted-foreground">Aprovados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{flaggedComments.length}</div>
                <div className="text-sm text-muted-foreground">Sinalizados</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{pendingComments.length}</div>
                <div className="text-sm text-muted-foreground">Pendentes</div>
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all" className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Todos
                  <Badge variant="secondary">{allComments.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="approved" className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Aprovados
                  <Badge variant="secondary">{approvedComments.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="flagged" className="flex items-center gap-2">
                  <Flag className="h-4 w-4" />
                  Sinalizados
                  <Badge variant="destructive">{flaggedComments.length}</Badge>
                </TabsTrigger>
                <TabsTrigger value="pending" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Pendentes
                  <Badge variant="outline">{pendingComments.length}</Badge>
                </TabsTrigger>
              </TabsList>

              {["all", "approved", "flagged", "pending"].map((tab) => (
                <TabsContent key={tab} value={tab} className="mt-6">
                  <CommentListContent
                    comments={getCommentsForTab(tab)}
                    currentUserId={currentUserId}
                    currentUserRole={currentUserRole}
                    isModerationView={isModerationView}
                  />
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      )}

      {!isModerationView && (
        <>
          {showForm && <CommentForm lessonId={lessonId} courseId={courseId} />}

          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Comentários ({allComments.length})
            </h3>
            <CommentListContent
              comments={allComments}
              currentUserId={currentUserId}
              currentUserRole={currentUserRole}
              isModerationView={isModerationView}
            />
          </div>
        </>
      )}
    </div>
  )
}

function CommentListContent({
  comments,
  currentUserId,
  currentUserRole,
  isModerationView,
}: {
  comments: any[]
  currentUserId: string
  currentUserRole: "student" | "teacher" | "admin"
  isModerationView: boolean
}) {
  if (comments.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>Nenhum comentário encontrado.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          currentUserId={currentUserId}
          currentUserRole={currentUserRole}
          isModerationView={isModerationView}
        />
      ))}
    </div>
  )
}
