"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface BreathingExercise {
  id: string
  name: string
  description: string
  inhale: number
  hold: number
  exhale: number
  cycles: number
}

export function BreathingTimer() {
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null)
  const [isActive, setIsActive] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [phase, setPhase] = useState<"inhale" | "hold" | "exhale" | "rest">("inhale")
  const [cycleCount, setCycleCount] = useState(0)
  const [totalCycles, setTotalCycles] = useState(0)

  const exercises: BreathingExercise[] = [
    {
      id: "box",
      name: "Box Breathing (4-4-4-4)",
      description: "Inhale 4s, Hold 4s, Exhale 4s, Hold 4s - Perfect for stress relief",
      inhale: 4,
      hold: 4,
      exhale: 4,
      cycles: 10,
    },
    {
      id: "478",
      name: "4-7-8 Breathing",
      description: "Inhale 4s, Hold 7s, Exhale 8s - Great for relaxation and sleep",
      inhale: 4,
      hold: 7,
      exhale: 8,
      cycles: 4,
    },
    {
      id: "alternate",
      name: "Alternate Nostril Breathing",
      description: "Balance your nervous system - Inhale 4s, Hold 4s, Exhale 4s",
      inhale: 4,
      hold: 4,
      exhale: 4,
      cycles: 8,
    },
  ]

  const currentExercise = exercises.find((e) => e.id === selectedExercise)

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isActive && currentExercise) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Move to next phase
            if (phase === "inhale") {
              setPhase("hold")
              return currentExercise.hold
            } else if (phase === "hold") {
              setPhase("exhale")
              return currentExercise.exhale
            } else if (phase === "exhale") {
              if (cycleCount < totalCycles - 1) {
                setCycleCount((c) => c + 1)
                setPhase("inhale")
                return currentExercise.inhale
              } else {
                setIsActive(false)
                setPhase("inhale")
                return 0
              }
            }
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isActive, phase, cycleCount, totalCycles, currentExercise])

  const startExercise = (exerciseId: string) => {
    const exercise = exercises.find((e) => e.id === exerciseId)
    if (exercise) {
      setSelectedExercise(exerciseId)
      setTotalCycles(exercise.cycles)
      setCycleCount(0)
      setPhase("inhale")
      setTimeLeft(exercise.inhale)
      setIsActive(true)
    }
  }

  const togglePause = () => {
    setIsActive(!isActive)
  }

  const resetExercise = () => {
    setIsActive(false)
    setSelectedExercise(null)
    setTimeLeft(0)
    setPhase("inhale")
    setCycleCount(0)
    setTotalCycles(0)
  }

  const getPhaseColor = () => {
    switch (phase) {
      case "inhale":
        return "from-blue-500 to-cyan-500"
      case "hold":
        return "from-purple-500 to-pink-500"
      case "exhale":
        return "from-green-500 to-emerald-500"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  const getPhaseText = () => {
    switch (phase) {
      case "inhale":
        return "Breathe In"
      case "hold":
        return "Hold"
      case "exhale":
        return "Breathe Out"
      default:
        return "Complete"
    }
  }

  return (
    <div className="space-y-6">
{!selectedExercise ? (
        <div className="space-y-4">
          <Card className="border-0 shadow-md bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">💨</span>
                Breathing Exercises with Timer
              </CardTitle>
              <CardDescription>Choose a breathing technique to calm your mind</CardDescription>
            </CardHeader>
          </Card>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {exercises.map((exercise) => (
              <Card key={exercise.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{exercise.name}</CardTitle>
                  <CardDescription>{exercise.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">Cycles: {exercise.cycles}</p>
                  <Button
                    onClick={() => startExercise(exercise.id)}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                  >
                    Start Exercise
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <Button onClick={resetExercise} variant="outline" className="mb-4 bg-transparent">
            ← Back to Exercises
          </Button>

          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>{currentExercise?.name}</CardTitle>
              <CardDescription>{currentExercise?.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className={`bg-gradient-to-br ${getPhaseColor()} p-12 rounded-lg text-center text-white`}>
                <p className="text-2xl font-semibold mb-4">{getPhaseText()}</p>
                <p className="text-7xl font-bold mb-4">{timeLeft}</p>
                <p className="text-lg">
                  Cycle {cycleCount + 1} of {totalCycles}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Progress</span>
                  <span>
                    {cycleCount + 1}/{totalCycles}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
                    style={{ width: `${((cycleCount + 1) / totalCycles) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-green-200 dark:border-green-800">
                <h3 className="font-semibold mb-4 text-foreground">Breathing Guide:</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">Inhale:</span>{" "}
                    {currentExercise?.inhale}s
                  </p>
                  <p>
                    <span className="font-semibold text-purple-600 dark:text-purple-400">Hold:</span>{" "}
                    {currentExercise?.hold}s
                  </p>
                  <p>
                    <span className="font-semibold text-green-600 dark:text-green-400">Exhale:</span>{" "}
                    {currentExercise?.exhale}s
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={togglePause}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                >
                  {isActive ? "⏸️ Pause" : "▶️ Resume"}
                </Button>
                <Button onClick={resetExercise} variant="outline" className="flex-1 bg-transparent">
                  Exit
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                💡 Tip: Practice breathing exercises daily for best results. Find a quiet space and focus on your
                breath.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
