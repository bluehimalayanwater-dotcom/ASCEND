"use client";

import React, { createContext, useContext, useState, ReactNode, useMemo, useEffect } from "react";
import { Zap, AlertCircle, Moon, LucideIcon, Sunrise, Sparkles, Brain, Heart, Shield, Users } from "lucide-react";

export interface Mission {
  id: number;
  text: string;
  completed: boolean;
  xp: number;
}

export interface Metrics {
  streak: string;
  studyHours: string;
  gymProgress: string;
  proteinIntake: number;
  targetProtein: number;
}

export interface TimelineEvent {
  id: string;
  time: string;
  event: string;
  type: "high" | "warning" | "low";
  icon: LucideIcon;
  color: string;
  bg: string;
  glow: string;
}

export interface EnergyReadingType {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
}

export interface MaturityMetrics {
  impulsiveness: number;
  emotionalControl: number;
  consistency: number;
  selfAwareness: number;
  reactionPatterns: number;
}

export interface AnalysisResult {
  shloka: string;
  translation: string;
  insight: string;
}

// PHYSIQUE PROTOCOL INTERFACES
export interface Exercise {
  name: string;
  sets: string;
  progress: number; // 0-100
  lastWeight?: string;
}

export interface ExerciseCategory {
  category: string;
  list: Exercise[];
}

export interface PhysiqueSplit {
  id: string;
  name: string;
  subtitle: string;
  groups: ExerciseCategory[];
}

export interface RecoveryStatus {
  sleepScore: number;
  sorenessLevel: number; // 0-100 (100 = heavily sore)
  centralFatigue: number; // 0-100
  intensityWarning: string | null;
}

interface AscendContextType {
  warScore: number;
  auraScore: number;
  incrementWarScore: (amount?: number) => void;
  incrementAuraScore: (amount?: number) => void;
  
  missions: Mission[];
  addMission: (text: string, xp?: number) => void;
  toggleMission: (id: number) => void;
  deleteMission: (id: number) => void;

  metrics: Metrics;
  updateMetric: <K extends keyof Metrics>(key: K, value: Metrics[K]) => void;

  focusScore: number;

  timelineEvents: TimelineEvent[];
  energyReadings: EnergyReadingType[];
  isAnalyzingTimeline: boolean;
  generateTimelineFromText: (text: string) => void;

  maturityMetrics: MaturityMetrics;
  innerAnalysisResult: AnalysisResult | null;
  isAnalyzingPsychology: boolean;
  analyzePsychology: (text: string) => void;

  // Physique Protocol additions
  physiqueSplits: PhysiqueSplit[];
  currentSplitIndex: number; // 0-5 = workout day, 6 = rest day
  isRestDay: boolean;
  dayNumber: number; // 1-7 in the cycle
  recoveryStatus: RecoveryStatus;
  completedExercises: Set<string>;
  toggleExercise: (exerciseKey: string) => void;
  updateSleepScore: (bedtime: string, wakeTime: string) => void;
}

const AscendContext = createContext<AscendContextType | undefined>(undefined);

const initialMissions: Mission[] = [
  { id: 1, text: "Study 3 hrs Deep Work", completed: false, xp: 50 },
  { id: 2, text: "Consume 150g Protein", completed: false, xp: 30 },
  { id: 3, text: "No short-form content until 8 PM", completed: false, xp: 40 },
  { id: 4, text: "Wake up before 6:00 AM", completed: false, xp: 20 },
];

const initialTimeline: TimelineEvent[] = [
  { id: "1", time: "08:00 AM", event: "Peak Focus Window", type: "high", icon: Zap, color: "text-aura-secondary", bg: "bg-aura-secondary/20", glow: "shadow-[0_0_15px_rgba(255,211,105,0.5)]" },
  { id: "2", time: "02:30 PM", event: "Burnout Risk Detected", type: "warning", icon: AlertCircle, color: "text-red-400", bg: "bg-red-400/20", glow: "shadow-[0_0_15px_rgba(248,113,113,0.5)]" },
  { id: "3", time: "06:00 PM", event: "Creative Flow State", type: "high", icon: Zap, color: "text-aura-primary", bg: "bg-aura-primary/20", glow: "shadow-[0_0_15px_rgba(157,107,255,0.5)]" },
  { id: "4", time: "10:00 PM", event: "Restoration Phase", type: "low", icon: Moon, color: "text-blue-400", bg: "bg-blue-400/20", glow: "shadow-[0_0_15px_rgba(96,165,250,0.5)]" },
];

const initialEnergies: EnergyReadingType[] = [
  { label: "Focus Energy", value: 0, icon: Brain, color: "from-[#9D6BFF] to-[#6b21a8]" },
  { label: "Emotional State", value: 0, icon: Heart, color: "from-[#FFD369] to-[#d97706]" },
  { label: "Confidence Level", value: 0, icon: Shield, color: "from-[#38bdf8] to-[#0284c7]" },
  { label: "Social Alignment", value: 0, icon: Users, color: "from-[#34d399] to-[#059669]" },
];

const initialMaturity: MaturityMetrics = {
  impulsiveness: 40, 
  emotionalControl: 65,
  consistency: 50,
  selfAwareness: 60,
  reactionPatterns: 45
};

// EPOCH: May 10, 2026 = Day 1 (Upper A)
// 7-day cycle: Day 1-6 = training, Day 7 = rest
const TRAINING_START_DATE = new Date(2026, 4, 10); // Month is 0-indexed (4 = May)

function getTodaysSplitIndex(): { splitIndex: number; isRest: boolean; dayNum: number } {
  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfEpoch = new Date(TRAINING_START_DATE.getFullYear(), TRAINING_START_DATE.getMonth(), TRAINING_START_DATE.getDate());
  const diffTime = startOfToday.getTime() - startOfEpoch.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const dayInCycle = ((diffDays % 7) + 7) % 7; // 0-6, handles negative values
  // 0 = Day 1 (Upper A), 1 = Day 2 (Lower A), ..., 5 = Day 6 (Arms B), 6 = Day 7 (Rest)
  return {
    splitIndex: dayInCycle < 6 ? dayInCycle : 0,
    isRest: dayInCycle === 6,
    dayNum: dayInCycle + 1
  };
}

const physiqueSplitsData: PhysiqueSplit[] = [
  {
    id: "upper_a", name: "UPPER A", subtitle: "Chest Thickness // Back Width",
    groups: [
      { category: "Primary Strength", list: [
        { name: "Incline Barbell Bench", sets: "4 × 5–6", progress: 0, lastWeight: "85kg → 90kg" },
        { name: "Flat Dumbbell Press", sets: "3 × 8–10", progress: 0, lastWeight: "36kg" }
      ]},
      { category: "Back Density", list: [
        { name: "Chest-Supported Row", sets: "4 × 8–10", progress: 0, lastWeight: "80kg" },
        { name: "Neutral Lat Pulldown", sets: "3 × 10–12", progress: 0 }
      ]},
      { category: "Isolation Finishers", list: [
        { name: "Cable Fly (Mid)", sets: "2 × 15", progress: 0 },
        { name: "Face Pulls", sets: "2 × 15", progress: 0 }
      ]}
    ]
  },
  {
    id: "lower_a", name: "LOWER A", subtitle: "Quad Dominance // Structure",
    groups: [
      { category: "Primary Compound", list: [
        { name: "High-Bar Squat", sets: "4 × 5–6", progress: 0, lastWeight: "120kg" }
      ]},
      { category: "Quad Volume", list: [
        { name: "Leg Press", sets: "3 × 10–12", progress: 0 },
        { name: "Bulgarian Split Squat", sets: "3 × 8/Leg", progress: 0 },
        { name: "Leg Extension", sets: "2 × 15–20", progress: 0 }
      ]},
      { category: "Lower Leg Development", list: [
        { name: "Standing Calf Raise", sets: "4 × 12–15", progress: 0 }
      ]}
    ]
  },
  {
    id: "arms_a", name: "ARMS A", subtitle: "Heavy Push // Heavy Pull",
    groups: [
      { category: "Shoulder Power", list: [
        { name: "Seated Barbell OHP", sets: "4 × 5–6", progress: 0 },
        { name: "DB Lateral Raise", sets: "4 × 12", progress: 0 }
      ]},
      { category: "Triceps Strength", list: [
        { name: "Close-Grip Bench", sets: "3 × 6–8", progress: 0 },
        { name: "Overhead Cable Extension", sets: "2 × 12–15", progress: 0 }
      ]},
      { category: "Biceps Strength", list: [
        { name: "EZ-Bar Curl", sets: "3 × 8–10", progress: 0 },
        { name: "Incline DB Curl", sets: "2 × 12–15", progress: 0 }
      ]}
    ]
  },
  {
    id: "upper_b", name: "UPPER B", subtitle: "V-Taper // Detail",
    groups: [
      { category: "Width Focus", list: [
        { name: "Weighted Pull-Up", sets: "4 × 6–8", progress: 0 },
        { name: "One-Arm DB Row", sets: "3 × 10/Side", progress: 0 },
        { name: "Straight-Arm Pulldown", sets: "3 × 15", progress: 0 }
      ]},
      { category: "Chest Detail", list: [
        { name: "Incline DB Press", sets: "3 × 8–10", progress: 0 },
        { name: "Low-to-High Fly", sets: "2 × 15", progress: 0 }
      ]},
      { category: "Rear Delt Detail", list: [
        { name: "Rear Delt Fly", sets: "2 × 15", progress: 0 }
      ]}
    ]
  },
  {
    id: "lower_b", name: "LOWER B", subtitle: "Posterior Chain // Glutes",
    groups: [
      { category: "Hip Hinge Strength", list: [
        { name: "Romanian Deadlift", sets: "4 × 6–8", progress: 0 }
      ]},
      { category: "Hamstring Development", list: [
        { name: "Seated Leg Curl", sets: "3 × 10–12", progress: 0 }
      ]},
      { category: "Functional Volume", list: [
        { name: "Walking Lunges", sets: "3 × 20 Steps", progress: 0 },
        { name: "Hip Thrust", sets: "2 × 10–12", progress: 0 }
      ]},
      { category: "Calves + Core", list: [
        { name: "Seated Calf Raise", sets: "4 × 15–20", progress: 0 },
        { name: "Hanging Leg Raise", sets: "3 × 12–15", progress: 0 },
        { name: "Cable Crunch", sets: "3 × 20", progress: 0 }
      ]}
    ]
  },
  {
    id: "arms_b", name: "ARMS B", subtitle: "Hypertrophy // Pump",
    groups: [
      { category: "Shoulder Width", list: [
        { name: "Cable Lateral Raise (Single)", sets: "4 × 15", progress: 0 },
        { name: "Rear Delt Machine", sets: "3 × 15", progress: 0 }
      ]},
      { category: "Triceps Superset", list: [
        { name: "Rope Pushdown", sets: "3 Rounds", progress: 0 },
        { name: "DB Overhead Extension", sets: "3 Rounds", progress: 0 }
      ]},
      { category: "Biceps Superset", list: [
        { name: "Preacher Curl", sets: "3 Rounds", progress: 0 },
        { name: "Hammer Curl", sets: "3 Rounds", progress: 0 }
      ]},
      { category: "Finisher", list: [
        { name: "Lat Drop Set", sets: "2 Rounds to Failure", progress: 0 }
      ]}
    ]
  }
];

export function AscendProvider({ children }: { children: ReactNode }) {
  const [warScore, setWarScore] = useState(0);
  const [auraScore, setAuraScore] = useState(0);

  const [missions, setMissions] = useState<Mission[]>(initialMissions);
  
  const [metrics, setMetrics] = useState<Metrics>({
    streak: "14",
    studyHours: "3.5",
    gymProgress: "Push",
    proteinIntake: 85,
    targetProtein: 150,
  });

  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(initialTimeline);
  const [energyReadings, setEnergyReadings] = useState<EnergyReadingType[]>(initialEnergies);
  const [isAnalyzingTimeline, setIsAnalyzingTimeline] = useState(false);

  const [maturityMetrics, setMaturityMetrics] = useState<MaturityMetrics>(initialMaturity);
  const [innerAnalysisResult, setInnerAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzingPsychology, setIsAnalyzingPsychology] = useState(false);

  // Physique Protocol — date-based auto-rotation
  const { splitIndex: currentSplitIndex, isRest: isRestDay, dayNum: dayNumber } = useMemo(() => getTodaysSplitIndex(), []);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());

  const toggleExercise = (exerciseKey: string) => {
    setCompletedExercises(prev => {
      const next = new Set(prev);
      if (next.has(exerciseKey)) {
        next.delete(exerciseKey);
      } else {
        next.add(exerciseKey);
      }
      return next;
    });
  };

  const [recoveryStatus, setRecoveryStatus] = useState<RecoveryStatus>({
    sleepScore: 0,
    sorenessLevel: 40,
    centralFatigue: 30,
    intensityWarning: null
  });

  const updateSleepScore = (bedtime: string, wakeTime: string) => {
    // Parse hours and minutes
    const [bedH, bedM] = bedtime.split(':').map(Number);
    const [wakeH, wakeM] = wakeTime.split(':').map(Number);

    // Convert to minutes since midnight
    let bedMinutes = bedH * 60 + bedM;
    let wakeMinutes = wakeH * 60 + wakeM;

    // If bedtime is in the PM evening range (e.g. 21:00-23:59), treat it as "last night"
    // If wakeMinutes <= bedMinutes, the person slept past midnight
    if (wakeMinutes <= bedMinutes) {
      // Sleep crossed midnight
      wakeMinutes += 24 * 60;
    }

    const sleepDurationMinutes = wakeMinutes - bedMinutes;
    const sleepHours = sleepDurationMinutes / 60;

    // Score calculation:
    // Perfect = 7.5-8.5 hours = 100%
    // 7-9 hours = 85-100%
    // 6-7 or 9-10 = 60-85%
    // <6 or >10 = penalty
    let durationScore: number;
    if (sleepHours >= 7.5 && sleepHours <= 8.5) {
      durationScore = 100;
    } else if (sleepHours >= 7 && sleepHours <= 9) {
      durationScore = 85 + (1 - Math.abs(sleepHours - 8) / 1) * 15;
    } else if (sleepHours >= 6 && sleepHours < 7) {
      durationScore = 60 + ((sleepHours - 6) / 1) * 25;
    } else if (sleepHours > 9 && sleepHours <= 10) {
      durationScore = 60 + ((10 - sleepHours) / 1) * 25;
    } else if (sleepHours >= 5 && sleepHours < 6) {
      durationScore = 30 + ((sleepHours - 5) / 1) * 30;
    } else {
      durationScore = Math.max(10, 30 - (Math.abs(sleepHours - 8) - 3) * 15);
    }

    // Bedtime bonus: sleeping before 11 PM (23:00) gets +10, before 10 PM gets +15
    // Sleeping after midnight gets penalized
    let bedtimeBonus = 0;
    if (bedH >= 20 && bedH < 22) bedtimeBonus = 10; // 8-10 PM ideal
    else if (bedH >= 22 && bedH < 23) bedtimeBonus = 5;  // 10-11 PM good
    else if (bedH >= 23 || bedH < 1) bedtimeBonus = 0;   // 11 PM - 1 AM neutral
    else if (bedH >= 1 && bedH < 4) bedtimeBonus = -15;  // 1-4 AM late penalty

    const finalScore = Math.round(Math.max(0, Math.min(100, durationScore + bedtimeBonus)));

    setRecoveryStatus(prev => ({ ...prev, sleepScore: finalScore }));
  };

  // SYSTEM SYNC LOGIC: Link Inner State emotional control to Recovery Central Fatigue
  useEffect(() => {
    if (maturityMetrics.emotionalControl < 50) {
      setRecoveryStatus(prev => ({
        ...prev,
        centralFatigue: 85,
        intensityWarning: "Central fatigue elevated due to high cognitive stress. Reduce intensity today."
      }));
    } else {
      setRecoveryStatus(prev => ({
        ...prev,
        centralFatigue: 30,
        intensityWarning: null
      }));
    }
  }, [maturityMetrics.emotionalControl]);

  const incrementWarScore = (amount = 1) => setWarScore((prev) => Math.min(prev + amount, 10));
  const incrementAuraScore = (amount = 1) => setAuraScore((prev) => Math.min(prev + amount, 10));

  const addMission = (text: string, xp: number = 30) => {
    setMissions(prev => [...prev, { id: Date.now(), text, completed: false, xp }]);
  };

  const toggleMission = (id: number) => {
    setMissions(prev => prev.map(m => {
      if (m.id === id) {
        if (!m.completed) incrementWarScore(1);
        return { ...m, completed: !m.completed };
      }
      return m;
    }));
  };

  const deleteMission = (id: number) => {
    setMissions(prev => prev.filter(m => m.id !== id));
  };

  const updateMetric = <K extends keyof Metrics>(key: K, value: Metrics[K]) => {
    setMetrics(prev => ({ ...prev, [key]: value }));
  };

  const focusScore = useMemo(() => {
    const totalMissions = missions.length;
    const completedMissions = missions.filter(m => m.completed).length;
    const missionRatio = totalMissions === 0 ? 0 : completedMissions / totalMissions;
    const proteinRatio = Math.min(metrics.proteinIntake / metrics.targetProtein, 1);
    const score = (missionRatio * 50) + (proteinRatio * 50);
    return Math.round(score);
  }, [missions, metrics.proteinIntake, metrics.targetProtein]);

  const generateTimelineFromText = (text: string) => {
    setIsAnalyzingTimeline(true);
    
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let newEvents: TimelineEvent[] = [];
      let newEnergies = [...initialEnergies];

      const isPositive = lowerText.match(/(excited|focus|ready|driven|happy|energized|flow|good|great)/);
      const isNegative = lowerText.match(/(tired|stress|anxious|exhausted|burnout|bad|sad|low)/);

      if (isPositive) {
        newEvents = [
          { id: "a1", time: "09:00 AM", event: "Heightened Focus State", type: "high", icon: Sparkles, color: "text-aura-secondary", bg: "bg-aura-secondary/20", glow: "shadow-[0_0_15px_rgba(255,211,105,0.5)]" },
          { id: "a2", time: "01:00 PM", event: "Creative Surge Expected", type: "high", icon: Zap, color: "text-aura-primary", bg: "bg-aura-primary/20", glow: "shadow-[0_0_15px_rgba(157,107,255,0.5)]" },
          { id: "a3", time: "08:00 PM", event: "Smooth Decompression", type: "low", icon: Moon, color: "text-blue-400", bg: "bg-blue-400/20", glow: "shadow-[0_0_15px_rgba(96,165,250,0.5)]" },
        ];
        newEnergies = [
          { label: "Focus Energy", value: 95, icon: Brain, color: "from-[#9D6BFF] to-[#6b21a8]" },
          { label: "Emotional State", value: 88, icon: Heart, color: "from-[#FFD369] to-[#d97706]" },
          { label: "Confidence Level", value: 92, icon: Shield, color: "from-[#38bdf8] to-[#0284c7]" },
          { label: "Social Alignment", value: 75, icon: Users, color: "from-[#34d399] to-[#059669]" },
        ];
      } else if (isNegative) {
        newEvents = [
          { id: "b1", time: "10:00 AM", event: "Energy Depletion Detected", type: "warning", icon: AlertCircle, color: "text-red-400", bg: "bg-red-400/20", glow: "shadow-[0_0_15px_rgba(248,113,113,0.5)]" },
          { id: "b2", time: "03:00 PM", event: "Critical Restoration Phase", type: "low", icon: Moon, color: "text-blue-400", bg: "bg-blue-400/20", glow: "shadow-[0_0_15px_rgba(96,165,250,0.5)]" },
        ];
        newEnergies = [
          { label: "Focus Energy", value: 35, icon: Brain, color: "from-[#9D6BFF] to-[#6b21a8]" },
          { label: "Emotional State", value: 40, icon: Heart, color: "from-[#FFD369] to-[#d97706]" },
          { label: "Confidence Level", value: 45, icon: Shield, color: "from-[#38bdf8] to-[#0284c7]" },
          { label: "Social Alignment", value: 30, icon: Users, color: "from-[#34d399] to-[#059669]" },
        ];
      } else {
        newEvents = [
          { id: "c1", time: "08:30 AM", event: "Stable Morning Routine", type: "low", icon: Sunrise, color: "text-blue-400", bg: "bg-blue-400/20", glow: "shadow-[0_0_15px_rgba(96,165,250,0.5)]" },
          { id: "c2", time: "02:00 PM", event: "Moderate Focus Window", type: "high", icon: Zap, color: "text-aura-secondary", bg: "bg-aura-secondary/20", glow: "shadow-[0_0_15px_rgba(255,211,105,0.5)]" },
        ];
        newEnergies = [
          { label: "Focus Energy", value: 65, icon: Brain, color: "from-[#9D6BFF] to-[#6b21a8]" },
          { label: "Emotional State", value: 60, icon: Heart, color: "from-[#FFD369] to-[#d97706]" },
          { label: "Confidence Level", value: 70, icon: Shield, color: "from-[#38bdf8] to-[#0284c7]" },
          { label: "Social Alignment", value: 65, icon: Users, color: "from-[#34d399] to-[#059669]" },
        ];
      }

      setTimelineEvents(newEvents);
      setEnergyReadings(newEnergies);
      setIsAnalyzingTimeline(false);
      incrementAuraScore(2); 
    }, 2000);
  };

  const analyzePsychology = (text: string) => {
    setIsAnalyzingPsychology(true);

    setTimeout(() => {
      const lowerText = text.toLowerCase();
      
      let analysis: AnalysisResult = {
        shloka: "तस्मादसक्तः सततं कार्यं कर्म समाचर | असक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ||",
        translation: "Therefore, without being attached to the fruits of activities, one should act as a matter of duty, for by working without attachment one attains the Supreme.",
        insight: "Your inner state appears balanced; continue to act from duty rather than desire."
      };
      
      const newMaturity = { ...maturityMetrics };

      if (lowerText.match(/(work|rest|guilt|guilty|productivity|achieve|validation|success)/)) {
        analysis = {
          shloka: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन | मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ||",
          translation: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action.",
          insight: "Detach your self-worth from the outcome and focus purely on the action itself."
        };
        newMaturity.selfAwareness = Math.min(newMaturity.selfAwareness + 5, 100);
        newMaturity.emotionalControl -= 5;
      } else if (lowerText.match(/(angry|frustrated|annoyed|mad|stupid|idiot|hate)/)) {
        analysis = {
          shloka: "क्रोधाद्भवति सम्मोहः सम्मोहात्स्मृतिविभ्रमः | स्मृतिभ्रंशाद्बुद्धिनाशो बुद्धिनाशात्प्रणश्यति ||",
          translation: "From anger comes delusion; from delusion, loss of memory; from loss of memory, the destruction of discrimination; from the destruction of discrimination, one falls down.",
          insight: "Anger clouds your judgment; observe the trigger without letting it control your response."
        };
        newMaturity.reactionPatterns -= 10;
        newMaturity.impulsiveness += 10;
      } else if (lowerText.match(/(lonely|alone|need|attention|sad|depend|ignore|empty)/)) {
        analysis = {
          shloka: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् | आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ||",
          translation: "Let a man lift himself by his own Self alone; let him not lower himself, for this Self alone is the friend of oneself and this Self alone is the enemy of oneself.",
          insight: "True strength and companionship must first be generated from within your own soul."
        };
        newMaturity.emotionalControl -= 5;
      } else if (lowerText.match(/(calm|accept|understand|observe|patience|steady|peace)/)) {
        analysis = {
          shloka: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय | सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ||",
          translation: "Be steadfast in yoga, O Arjuna. Perform your duty and abandon all attachment to success or failure. Such evenness of mind is called yoga.",
          insight: "Your equanimity is growing; maintain this balance regardless of external circumstances."
        };
        newMaturity.selfAwareness += 10;
        newMaturity.reactionPatterns += 10;
        newMaturity.emotionalControl += 10;
        newMaturity.impulsiveness -= 10;
      }

      // Clamp values 0-100
      Object.keys(newMaturity).forEach(k => {
        const key = k as keyof MaturityMetrics;
        newMaturity[key] = Math.max(0, Math.min(100, newMaturity[key]));
      });

      setMaturityMetrics(newMaturity);
      setInnerAnalysisResult(analysis);
      setIsAnalyzingPsychology(false);
    }, 2500);
  }

  return (
    <AscendContext.Provider value={{ 
      warScore, auraScore, incrementWarScore, incrementAuraScore,
      missions, addMission, toggleMission, deleteMission,
      metrics, updateMetric,
      focusScore,
      timelineEvents, energyReadings, isAnalyzingTimeline, generateTimelineFromText,
      maturityMetrics, innerAnalysisResult, isAnalyzingPsychology, analyzePsychology,
      physiqueSplits: physiqueSplitsData, currentSplitIndex, isRestDay, dayNumber, recoveryStatus,
      completedExercises, toggleExercise, updateSleepScore
    }}>
      {children}
    </AscendContext.Provider>
  );
}

export function useAscend() {
  const context = useContext(AscendContext);
  if (context === undefined) {
    throw new Error("useAscend must be used within an AscendProvider");
  }
  return context;
}
