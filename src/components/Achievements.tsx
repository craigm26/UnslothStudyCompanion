import React from 'react';
import { useProgress } from './ProgressProvider';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (progress: any) => boolean;
  category: 'learning' | 'mastery' | 'exploration' | 'completion';
}

const achievements: Achievement[] = [
  // Learning Achievements
  {
    id: 'first-quiz',
    title: 'Quiz Rookie',
    description: 'Complete your first quiz',
    icon: '🎯',
    category: 'learning',
    condition: (progress) => {
      return Object.values(progress.quizzes).some((quiz: any) => 
        Object.values(quiz).some((answer: any) => answer.isCorrect)
      );
    }
  },
  {
    id: 'first-checklist',
    title: 'Task Starter',
    description: 'Complete your first checklist item',
    icon: '✅',
    category: 'learning',
    condition: (progress) => {
      return Object.values(progress.checklists).some((checklist: any) => 
        Object.values(checklist).some((item: any) => item.completed)
      );
    }
  },
  
  // Mastery Achievements
  {
    id: 'core-fundamentals-master',
    title: 'Core Fundamentals Master',
    description: 'Complete all Core Fundamentals lessons',
    icon: '🛠️',
    category: 'mastery',
    condition: (progress) => {
      const coreLessons = ['model-requirements', 'setup-install', 'choosing-models'];
      return coreLessons.every(lessonId => {
        const quizProgress = getQuizProgressForLesson(progress, lessonId);
        const checklistProgress = getChecklistProgressForLesson(progress, lessonId);
        const totalItems = quizProgress.total + checklistProgress.total;
        const completedItems = quizProgress.completed + checklistProgress.completed;
        return totalItems > 0 && completedItems === totalItems;
      });
    }
  },
  {
    id: 'fine-tuning-expert',
    title: 'Fine-tuning Expert',
    description: 'Complete all Fine-tuning Mastery lessons',
    icon: '🧬',
    category: 'mastery',
    condition: (progress) => {
      const fineTuningLessons = ['fine-tuning-guide', 'lora-hyperparameters', 'datasets-guide'];
      return fineTuningLessons.every(lessonId => {
        const quizProgress = getQuizProgressForLesson(progress, lessonId);
        const checklistProgress = getChecklistProgressForLesson(progress, lessonId);
        const totalItems = quizProgress.total + checklistProgress.total;
        const completedItems = quizProgress.completed + checklistProgress.completed;
        return totalItems > 0 && completedItems === totalItems;
      });
    }
  },
  
  // Exploration Achievements
  {
    id: 'quiz-perfectionist',
    title: 'Quiz Perfectionist',
    description: 'Get 100% correct on any lesson quiz',
    icon: '🏆',
    category: 'exploration',
    condition: (progress) => {
      return Object.values(progress.quizzes).some((quiz: any) => {
        const answers = Object.values(quiz);
        return answers.length > 0 && answers.every((answer: any) => answer.isCorrect);
      });
    }
  },
  {
    id: 'knowledge-seeker',
    title: 'Knowledge Seeker',
    description: 'Visit lessons from 3 different tracks',
    icon: '🔍',
    category: 'exploration',
    condition: (progress) => {
      const trackLessons = {
        'Core Fundamentals': ['model-requirements', 'setup-install', 'choosing-models'],
        'Fine-tuning Mastery': ['fine-tuning-guide', 'lora-hyperparameters', 'datasets-guide'],
        'Advanced Techniques': ['reinforcement-learning'],
        'Practical Applications': ['model-deployment']
      };
      
      const visitedTracks = Object.entries(trackLessons).filter(([track, lessons]) =>
        lessons.some(lessonId => 
          progress.quizzes[lessonId] || progress.checklists[lessonId]
        )
      );
      
      return visitedTracks.length >= 3;
    }
  },
  
  // Completion Achievements
  {
    id: 'unsloth-scholar',
    title: 'Unsloth Scholar',
    description: 'Complete 75% of all available content',
    icon: '🎓',
    category: 'completion',
    condition: (progress) => {
      const allLessons = [
        'model-requirements', 'setup-install', 'choosing-models',
        'fine-tuning-guide', 'lora-hyperparameters', 'datasets-guide',
        'reinforcement-learning', 'model-deployment'
      ];
      
      let totalItems = 0;
      let completedItems = 0;
      
      allLessons.forEach(lessonId => {
        const quizProgress = getQuizProgressForLesson(progress, lessonId);
        const checklistProgress = getChecklistProgressForLesson(progress, lessonId);
        totalItems += quizProgress.total + checklistProgress.total;
        completedItems += quizProgress.completed + checklistProgress.completed;
      });
      
      return totalItems > 0 && (completedItems / totalItems) >= 0.75;
    }
  },
  {
    id: 'unsloth-master',
    title: 'Unsloth Master',
    description: 'Complete 100% of all available content',
    icon: '👑',
    category: 'completion',
    condition: (progress) => {
      const allLessons = [
        'model-requirements', 'setup-install', 'choosing-models',
        'fine-tuning-guide', 'lora-hyperparameters', 'datasets-guide',
        'reinforcement-learning', 'model-deployment'
      ];
      
      return allLessons.every(lessonId => {
        const quizProgress = getQuizProgressForLesson(progress, lessonId);
        const checklistProgress = getChecklistProgressForLesson(progress, lessonId);
        const totalItems = quizProgress.total + checklistProgress.total;
        const completedItems = quizProgress.completed + checklistProgress.completed;
        return totalItems > 0 && completedItems === totalItems;
      });
    }
  }
];

// Helper functions
function getQuizProgressForLesson(progress: any, lessonId: string) {
  const quiz = progress.quizzes[lessonId] || {};
  const answers = Object.values(quiz);
  return {
    total: answers.length,
    completed: answers.filter((answer: any) => answer.isCorrect).length
  };
}

function getChecklistProgressForLesson(progress: any, lessonId: string) {
  const checklist = progress.checklists[lessonId] || {};
  const items = Object.values(checklist);
  return {
    total: items.length,
    completed: items.filter((item: any) => item.completed).length
  };
}

export default function Achievements() {
  const { progress } = useProgress();

  const unlockedAchievements = achievements.filter(achievement => 
    achievement.condition(progress)
  );

  const achievementsByCategory = achievements.reduce((acc, achievement) => {
    if (!acc[achievement.category]) {
      acc[achievement.category] = [];
    }
    acc[achievement.category].push(achievement);
    return acc;
  }, {} as Record<string, Achievement[]>);

  const categoryNames = {
    learning: 'Learning',
    mastery: 'Mastery',
    exploration: 'Exploration',
    completion: 'Completion'
  };

  const categoryColors = {
    learning: 'bg-blue-500',
    mastery: 'bg-green-500',
    exploration: 'bg-purple-500',
    completion: 'bg-yellow-500'
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">🏆 Achievements</h2>
        <div className="text-sm text-gray-600 dark:text-gray-300">
          {unlockedAchievements.length} of {achievements.length} unlocked
        </div>
      </div>

      {Object.entries(categoryNames).map(([category, name]) => {
        const categoryAchievements = achievementsByCategory[category] || [];
        const unlockedInCategory = categoryAchievements.filter(achievement => 
          unlockedAchievements.includes(achievement)
        );

        return (
          <div key={category} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-white dark:bg-gray-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-3 h-3 rounded-full ${categoryColors[category as keyof typeof categoryColors]}`} />
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{name}</h3>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                ({unlockedInCategory.length}/{categoryAchievements.length})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoryAchievements.map(achievement => {
                const isUnlocked = unlockedAchievements.includes(achievement);
                
                return (
                  <div 
                    key={achievement.id}
                    className={`p-4 rounded-lg border ${
                      isUnlocked 
                        ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20' 
                        : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 opacity-60'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{achievement.icon}</span>
                      <div>
                        <h4 className={`font-medium ${
                          isUnlocked ? 'text-green-800 dark:text-green-200' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {achievement.title}
                        </h4>
                        <p className={`text-sm ${
                          isUnlocked ? 'text-green-700 dark:text-green-300' : 'text-gray-500 dark:text-gray-500'
                        }`}>
                          {achievement.description}
                        </p>
                        {isUnlocked && (
                          <div className="mt-2">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200">
                              ✓ Unlocked
                            </span>
                          </div>
                        )}
                      </div>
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
