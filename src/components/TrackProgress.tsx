import React from 'react';
import { useProgress } from './ProgressProvider';

interface Lesson {
  id: string;
  title: string;
  url: string;
  order?: number;
}

interface Track {
  name: string;
  lessons: Lesson[];
  color: string;
  icon: string;
}

const tracks: Track[] = [
  {
    name: "Core Fundamentals",
    color: "bg-blue-500",
    icon: "🛠️",
    lessons: [
      { id: "model-requirements", title: "Unsloth Requirements & Hardware", url: "/lessons/model-requirements", order: 1 },
      { id: "setup-install", title: "Install & Verify Unsloth", url: "/lessons/setup-install", order: 2 },
      { id: "choosing-models", title: "Choosing Models", url: "/lessons/choosing-models", order: 3 },
    ]
  },
  {
    name: "Fine-tuning Mastery",
    color: "bg-green-500",
    icon: "🧬",
    lessons: [
      { id: "fine-tuning-guide", title: "Fine-tuning LLMs Guide", url: "/lessons/fine-tuning-guide", order: 1 },
      { id: "lora-hyperparameters", title: "LoRA Hyperparameters Guide", url: "/lessons/lora-hyperparameters", order: 2 },
      { id: "datasets-guide", title: "Datasets Guide", url: "/lessons/datasets-guide", order: 3 },
    ]
  },
  {
    name: "Advanced Techniques",
    color: "bg-purple-500",
    icon: "💡",
    lessons: [
      { id: "reinforcement-learning", title: "Reinforcement Learning Guide", url: "/lessons/reinforcement-learning", order: 1 },
    ]
  },
  {
    name: "Practical Applications",
    color: "bg-orange-500",
    icon: "🚀",
    lessons: [
      { id: "model-deployment", title: "Model Deployment Guide", url: "/lessons/model-deployment", order: 1 },
    ]
  }
];

function getTrackColorClass(tailwindColor: string): string {
  const colorMap: Record<string, string> = {
    'bg-blue-500': 'track-blue',
    'bg-green-500': 'track-green',
    'bg-purple-500': 'track-purple',
    'bg-orange-500': 'track-orange'
  };
  return colorMap[tailwindColor] || 'track-blue';
}

export default function TrackProgress() {
  const { getQuizProgress, getChecklistProgress } = useProgress();

  const calculateTrackProgress = (track: Track) => {
    let totalItems = 0;
    let completedItems = 0;

    track.lessons.forEach(lesson => {
      const quizProgress = getQuizProgress(lesson.id);
      const checklistProgress = getChecklistProgress(lesson.id);
      
      totalItems += quizProgress.total + checklistProgress.total;
      completedItems += quizProgress.completed + checklistProgress.completed;
    });

    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  };

  const getTrackStatus = (progress: number) => {
    if (progress === 0) return "🔒 Not Started";
    if (progress < 100) return "🔄 In Progress";
    return "✅ Completed";
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-primary">Learning Tracks</h2>
      
      {tracks.map((track) => {
        const progress = calculateTrackProgress(track);
        const status = getTrackStatus(progress);
        
        return (
          <div key={track.name} className="track-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{track.icon}</span>
                <h3 className="text-xl font-semibold text-primary">{track.name}</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-secondary">{status}</span>
                <div className="w-20 progress-bar-track">
                  <div 
                    className={`progress-bar-fill ${getTrackColorClass(track.color)}`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-primary">{progress}%</span>
              </div>
            </div>
            
            <div className="space-y-2">
              {track.lessons
                .sort((a, b) => (a.order || 0) - (b.order || 0))
                .map((lesson) => {
                  const quizProgress = getQuizProgress(lesson.id);
                  const checklistProgress = getChecklistProgress(lesson.id);
                  const totalItems = quizProgress.total + checklistProgress.total;
                  const completedItems = quizProgress.completed + checklistProgress.completed;
                  const lessonProgress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
                  
                  return (
                    <div key={lesson.id} className="track-lesson flex items-center justify-between">
                      <a 
                        href={lesson.url}
                        className="track-lesson-link flex-1"
                        style={{ flex: 1 }}
                      >
                        {lesson.title}
                      </a>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted">
                          {completedItems}/{totalItems} items
                        </span>
                        <div className="w-16 progress-bar-mini">
                          <div 
                            className={`progress-bar-mini-fill ${getTrackColorClass(track.color)}`}
                            style={{ width: `${lessonProgress}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-secondary w-8">
                          {lessonProgress}%
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
