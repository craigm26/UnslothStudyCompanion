import { create } from "zustand";
import dayjs from "dayjs";

export type BadgeId = "setup-complete" | "first-lora" | "dataset-prep";
type QuizResult = { lessonId:string; qid:string; correct:boolean; ts:number };

type State = {
  xp: number;
  streak: number;
  lastCheckIn?: string;
  badges: Record<BadgeId, boolean>;
  checklist: Record<string, boolean>;
  quizzes: QuizResult[];
};
const key = "unsloth_path_progress_v1";
const base: State = { xp:0, streak:0, badges:{ "setup-complete":false,"first-lora":false,"dataset-prep":false }, checklist:{}, quizzes:[] };

export const useProgress = create<State & {
  checkIn: () => void;
  toggleItem: (id:string)=>void;
  awardBadge: (b:BadgeId)=>void;
  addXP: (n:number)=>void;
  recordQuiz: (r:QuizResult)=>void;
  reset: ()=>void;
  exportData: ()=>string;
  importData: (json:string)=>void;
  getQuizProgress: (lessonId: string) => { total: number; completed: number };
  getChecklistProgress: (lessonId: string) => { total: number; completed: number };
  progress: State;
}>((set,get)=>({
  ...load(),
  checkIn: () => {
    const today = dayjs().format("YYYY-MM-DD");
    const last = get().lastCheckIn;
    const increment = last && dayjs(today).diff(dayjs(last), "day") === 1 ? 1 : 0;
    set((s:any)=>({ lastCheckIn: today, streak: increment ? s.streak+1 : 1 }));
    persist(get());
  },
  toggleItem: (id) => { set((s:any)=>({ checklist:{...s.checklist,[id]:!s.checklist[id]}, xp:s.xp+5 })); persist(get()); },
  awardBadge: (b) => { set((s:any)=>({ badges:{...s.badges,[b]:true}, xp:s.xp+25 })); persist(get()); },
  addXP: (n) => { set((s:any)=>({ xp:s.xp+n })); persist(get()); },
  recordQuiz: (r) => { set((s:any)=>({ quizzes:[...s.quizzes, r], xp:s.xp+(r.correct?10:0) })); persist(get()); },
  reset: ()=>{ persist(base); set({...base}); },
  exportData: ()=> JSON.stringify(get(), null, 2),
  importData: (json)=>{ const data = JSON.parse(json); persist(data); set(data); },
  getQuizProgress: (lessonId: string) => {
    const state = get();
    const lessonQuizzes = state.quizzes.filter(q => q.lessonId === lessonId);
    const uniqueQuestions = new Set(lessonQuizzes.map(q => q.qid));
    const correctAnswers = lessonQuizzes.filter(q => q.correct);
    const uniqueCorrect = new Set(correctAnswers.map(q => q.qid));
    return { total: uniqueQuestions.size, completed: uniqueCorrect.size };
  },
  getChecklistProgress: (lessonId: string) => {
    const state = get();
    const lessonChecklist = Object.entries(state.checklist).filter(([id]) => id.startsWith(lessonId + '-'));
    const completed = lessonChecklist.filter(([_, value]) => value);
    return { total: lessonChecklist.length, completed: completed.length };
  },
  get progress() { return get() as State; },
}));

function persist(s:State){ try{ localStorage.setItem(key, JSON.stringify(s)); }catch{} }
function load(): State {
  try { return JSON.parse(localStorage.getItem(key) || "") as State; } catch { return base; }
}
