"use client"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@kit/ui/button"
import { Card, CardContent } from "@kit/ui/card"
import { Badge } from "@kit/ui/badge"
import { Avatar, AvatarFallback } from "@kit/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@kit/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@kit/ui/alert-dialog"
import { Textarea } from "@kit/ui/textarea"
import { MoreHorizontal, Reply, Edit, Trash2, Flag, CheckCircle, XCircle, Shield } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { ptBR } from "date-fns/locale"
import { toast } from "sonner"
import { CommentForm } from "./comment-form"

interface Comment {
  id: string
  content: string
  createdAt: string
  updatedAt?: string
  flagged: boolean
  approved: boolean
  user: {
    id: string
    name: string
    role: "student" | "teacher" | "admin"
  }
  replies?: Comment[]
  lessonId?: string
  courseId?: string
  parentId?: string
}

interface CommentItemProps {
  comment: Comment
  currentUserId: string
  currentUserRole: "student" | "teacher" | "admin"
  depth?: number
  isModerationView?: boolean
}

export function CommentItem({
  comment,
  currentUserId,
  currentUserRole,
  depth = 0,
  isModerationView = false,
}: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState(comment.content)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const queryClient = useQueryClient()

  const canEdit = comment.user.id === currentUserId && !comment.flagged
  const canDelete = comment.user.id === currentUserId || ["teacher", "admin"].includes(currentUserRole)
  const canModerate = ["teacher", "admin"].includes(currentUserRole)
  const canReply = depth < 3 && !comment.flagged

  const updateComment = useMutation({
    mutationFn: async (data: { id: string; content?: string; flagged?: boolean; approved?: boolean }) => {
      const response = await fetch(`/api/portal/comments/${data.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Erro ao atualizar comentário")
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] })
      setIsEditing(false)
      toast.success("Comentário atualizado!")
    },
    onError: () => {
      toast.error("Erro ao atualizar comentário")
    },
  })

  const deleteComment = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/portal/comments/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Erro ao excluir comentário")
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] })
      toast.success("Comentário excluído!")
    },
    onError: () => {
      toast.error("Erro ao excluir comentário")
    },
  })

  const handleEdit = () => {
    updateComment.mutate({ id: comment.id, content: editContent })
  }

  const handleFlag = () => {
    updateComment.mutate({ id: comment.id, flagged: !comment.flagged })
  }

  const handleApprove = () => {
    updateComment.mutate({ id: comment.id, approved: !comment.approved })
  }

  const handleDelete = () => {
    deleteComment.mutate(comment.id)
    setShowDeleteDialog(false)
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800"
      case "teacher":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "admin":
        return "Admin"
      case "teacher":
        return "Professor"
      default:
        return "Aluno"
    }
  }

  // Don't show flagged comments to students unless they're the author
  if (comment.flagged && currentUserRole === "student" && comment.user.id !== currentUserId) {
    return null
  }

  return (
    <div className={`space-y-4 ${depth > 0 ? "ml-8 border-l-2 border-muted pl-4" : ""}`}>
      <Card className={comment.flagged ? "border-red-200 bg-red-50/50" : ""}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">
                {comment.user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{comment.user.name}</span>
                <Badge variant="secondary" className={`text-xs ${getRoleColor(comment.user.role)}`}>
                  {getRoleLabel(comment.user.role)}
                </Badge>
                {comment.user.role !== "student" && <Shield className="h-3 w-3 text-blue-600" />}
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(comment.createdAt), {
                    addSuffix: true,
                    locale: ptBR,
                  })}
                </span>
                {comment.updatedAt && comment.updatedAt !== comment.createdAt && (
                  <span className="text-xs text-muted-foreground">(editado)</span>
                )}
              </div>

              {isModerationView && (
                <div className="flex gap-2">
                  {comment.flagged && (
                    <Badge variant="destructive" className="text-xs">
                      <Flag className="h-3 w-3 mr-1" />
                      Sinalizado
                    </Badge>
                  )}
                  {!comment.approved && (
                    <Badge variant="outline" className="text-xs">
                      Pendente aprovação
                    </Badge>
                  )}
                  {comment.approved && (
                    <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Aprovado
                    </Badge>
                  )}
                </div>
              )}

              {isEditing ? (
                <div className="space-y-2">
                  <Textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="min-h-[80px]"
                    maxLength={1000}
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleEdit} disabled={updateComment.isPending}>
                      Salvar
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                      Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
              )}

              <div className="flex items-center gap-2">
                {canReply && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowReplyForm(!showReplyForm)}
                    className="h-8 px-2 text-xs"
                  >
                    <Reply className="h-3 w-3 mr-1" />
                    Responder
                  </Button>
                )}

                {(canEdit || canDelete || canModerate) && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {canEdit && (
                        <DropdownMenuItem onClick={() => setIsEditing(true)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                      )}
                      {canModerate && (
                        <>
                          <DropdownMenuItem onClick={handleFlag}>
                            <Flag className="h-4 w-4 mr-2" />
                            {comment.flagged ? "Remover sinalização" : "Sinalizar"}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={handleApprove}>
                            {comment.approved ? (
                              <>
                                <XCircle className="h-4 w-4 mr-2" />
                                Desaprovar
                              </>
                            ) : (
                              <>
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Aprovar
                              </>
                            )}
                          </DropdownMenuItem>
                        </>
                      )}
                      {canDelete && (
                        <DropdownMenuItem onClick={() => setShowDeleteDialog(true)} className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Excluir
                        </DropdownMenuItem>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {showReplyForm && (
        <div className="ml-8">
          <CommentForm
            lessonId={comment.lessonId}
            courseId={comment.courseId}
            parentId={comment.id}
            onCancel={() => setShowReplyForm(false)}
            placeholder="Escreva sua resposta..."
          />
        </div>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="space-y-4">
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              currentUserId={currentUserId}
              currentUserRole={currentUserRole}
              depth={depth + 1}
              isModerationView={isModerationView}
            />
          ))}
        </div>
      )}

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir comentário</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir este comentário? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
