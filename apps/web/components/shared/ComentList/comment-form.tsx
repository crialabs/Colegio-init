
"use client"

import type React from "react"

import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Button } from "@kit/ui/button"
import { Textarea } from "@kit/ui/textarea"
import { Card, CardContent } from "@kit/ui/card"
import { Loader2, Send } from "lucide-react"
import { toast } from "sonner"

interface CommentFormProps {
  lessonId?: string
  courseId?: string
  parentId?: string
  onCancel?: () => void
  placeholder?: string
}

export function CommentForm({ lessonId, courseId, parentId, onCancel, placeholder }: CommentFormProps) {
  const [content, setContent] = useState("")
  const queryClient = useQueryClient()

  const createComment = useMutation({
    mutationFn: async (data: { content: string; lessonId?: string; courseId?: string; parentId?: string }) => {
      const response = await fetch("/api/portal/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Erro ao criar comentário")
      return response.json()
    },
    onSuccess: () => {
      toast.success("Comentário adicionado com sucesso!")
      setContent("")
      onCancel?.()
      queryClient.invalidateQueries({ queryKey: ["comments"] })
    },
    onError: () => {
      toast.error("Erro ao adicionar comentário")
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    createComment.mutate({
      content: content.trim(),
      lessonId,
      courseId,
      parentId,
    })
  }

  return (
    <Card>
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={placeholder || "Escreva seu comentário..."}
            className="min-h-[100px] resize-none"
            maxLength={1000}
          />
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{content.length}/1000 caracteres</span>
            <div className="flex gap-2">
              {onCancel && (
                <Button type="button" variant="outline" onClick={onCancel}>
                  Cancelar
                </Button>
              )}
              <Button type="submit" disabled={!content.trim() || createComment.isPending} className="gap-2">
                {createComment.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                Comentar
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
