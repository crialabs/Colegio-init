"use client"


import { Button } from "@kit/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@kit/ui/card"

import { Progress } from "@kit/ui/progress"
import { Clock, AlertCircle, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function QuizAttemptPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [timeLeft] = useState(15 * 60)

  const quiz = {
    title: "Quiz: Normas Regulamentadoras",
    totalQuestions: 15,
    passingScore: 70,
    timeLimit: 15,
    questions: [
      {
        id: 1,
        text: "Qual é o objetivo principal da NR-6?",
        options: [
          "Regulamentar o uso de EPIs",
          "Estabelecer normas de segurança em altura",
          "Controlar ruído no ambiente de trabalho",
          "Regular o armazenamento de produtos químicos",
        ],
      },
      {
        id: 2,
        text: "Quantas horas de treinamento são obrigatórias para uso de EPI?",
        options: ["2 horas", "4 horas", "8 horas", "Depende do EPI"],
      },
      {
        id: 3,
        text: "O que significa o termo 'CA' em relação a EPIs?",
        options: [
          "Certificado de Aprovação",
          "Certificado de Autorização",
          "Controle de Aplicação",
          "Avaliação Contínua",
        ],
      },
    ],
  }

  const handleAnswer = (option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: option,
    }))
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  if (submitted) {
    const correctAnswers = 2
    const score = Math.round((correctAnswers / quiz.questions.length) * 100)
    const passed = score >= quiz.passingScore

    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50/50 px-4 py-6">
        <Card className="w-full max-w-md border-0 shadow-lg">
          <CardContent className="pt-12 pb-8 text-center space-y-6">
            {passed ? (
              <>
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-coltec-blue">Parabéns!</h2>
                  <p className="text-slate-600 mt-2">Você foi aprovado nesta avaliação</p>
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="h-8 w-8 text-amber-600" />
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-coltec-blue">Não foi desta vez</h2>
                  <p className="text-slate-600 mt-2">Continue estudando para melhorar seu desempenho</p>
                </div>
              </>
            )}

            <div className="space-y-2">
              <p className="text-sm text-slate-600">Sua nota</p>
              <div className="text-4xl font-bold text-coltec-gold">{score}%</div>
              <p className="text-xs text-muted-foreground">Pontuação mínima: {quiz.passingScore}%</p>
            </div>

            <div className="space-y-3 pt-4">
              <Button className="w-full bg-coltec-blue hover:bg-coltec-blue/90">Voltar aos Cursos</Button>
              {!passed && (
                <Button variant="outline" className="w-full border-coltec-blue text-coltec-blue bg-transparent">
                  Tentar Novamente
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header with Timer */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-coltec-blue">{quiz.title}</h1>
            <p className="text-sm text-muted-foreground">
              Questão {currentQuestion + 1} de {quiz.questions.length}
            </p>
          </div>
          <div className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg font-semibold">
            <Clock className="h-5 w-5" />
            <span>
              {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <Progress value={((currentQuestion + 1) / quiz.questions.length) * 100} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="mb-6 border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">{quiz.questions[currentQuestion]?.text}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quiz.questions[currentQuestion]?.options.map((option, index) => (
              <label
                key={index}
                className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-slate-50/50 transition"
              >
                <input
                  type="radio"
                  name="answer"
                  checked={answers[currentQuestion] === option}
                  onChange={() => handleAnswer(option)}
                  className="w-4 h-4 cursor-pointer accent-coltec-blue"
                />
                <span className="text-sm">{option}</span>
              </label>
            ))}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
            className="border-coltec-blue/20 bg-transparent"
          >
            Anterior
          </Button>

          <div className="flex gap-2 overflow-x-auto sm:gap-1">
            {quiz.questions.map((_, index) => (
              <Button
                key={index}
                size="sm"
                variant={answers[index] ? "default" : "outline"}
                className={`${
                  answers[index] ? "bg-coltec-blue hover:bg-coltec-blue/90" : "border-slate-200 hover:bg-slate-100"
                }`}
                onClick={() => setCurrentQuestion(index)}
              >
                {index + 1}
              </Button>
            ))}
          </div>

          {currentQuestion === quiz.questions.length - 1 ? (
            <Button
              onClick={handleSubmit}
              className="bg-coltec-gold hover:bg-coltec-gold/90 text-coltec-blue font-semibold"
            >
              Enviar Resposta
            </Button>
          ) : (
            <Button onClick={handleNext} className="bg-coltec-blue hover:bg-coltec-blue/90">
              Próxima
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
