
import { Testimonial, GymEvent, Workout, User, UserRole, FoodEntry, StepEntry } from '../types';

const KEYS = {
  TESTIMONIALS: 'pulse_testimonials',
  EVENTS: 'pulse_events',
  WORKOUTS: 'pulse_workouts',
  FOOD: 'pulse_food_entries',
  STEPS: 'pulse_step_history',
  USER: 'pulse_current_user',
  ALL_USERS: 'pulse_all_users'
};

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    content: 'PULSE changed my life. I lost 20lbs in 3 months and feel stronger than ever!',
    imageUrl: 'https://picsum.photos/seed/sarah/400/300',
    date: '2024-05-01T10:00:00.000Z'
  },
  {
    id: '2',
    name: 'Mike Chen',
    content: 'The personal trainers here are top-notch. They really push you to your limits.',
    imageUrl: 'https://picsum.photos/seed/mike/400/300',
    date: '2024-05-15T14:30:00.000Z'
  }
];

const DEFAULT_EVENTS: GymEvent[] = [
  {
    id: '1',
    title: 'High Intensity Blast',
    description: 'A 45-minute metabolic conditioning session.',
    date: '2024-06-10',
    time: '08:00 AM',
    category: 'Class'
  },
  {
    id: '2',
    title: 'Nutrition Masterclass',
    description: 'Learn how to meal prep for performance.',
    date: '2024-06-15',
    time: '06:30 PM',
    category: 'Workshop'
  }
];

export const getTestimonials = (): Testimonial[] => {
  const data = localStorage.getItem(KEYS.TESTIMONIALS);
  return data ? JSON.parse(data) : DEFAULT_TESTIMONIALS;
};

export const saveTestimonial = (t: Testimonial) => {
  const current = getTestimonials();
  localStorage.setItem(KEYS.TESTIMONIALS, JSON.stringify([t, ...current]));
};

export const getEvents = (): GymEvent[] => {
  const data = localStorage.getItem(KEYS.EVENTS);
  return data ? JSON.parse(data) : DEFAULT_EVENTS;
};

export const saveEvent = (e: GymEvent) => {
  const current = getEvents();
  localStorage.setItem(KEYS.EVENTS, JSON.stringify([e, ...current]));
};

export const getAllWorkouts = (): Workout[] => {
  const data = localStorage.getItem(KEYS.WORKOUTS);
  return data ? JSON.parse(data) : [];
};

export const getWorkouts = (userId: string): Workout[] => {
  const all = getAllWorkouts();
  return all.filter(w => w.userId === userId);
};

export const saveWorkout = (w: Workout) => {
  const all = getAllWorkouts();
  localStorage.setItem(KEYS.WORKOUTS, JSON.stringify([w, ...all]));
};

export const updateWorkout = (updatedWorkout: Workout) => {
  const all = getAllWorkouts();
  const index = all.findIndex(w => w.id === updatedWorkout.id);
  if (index !== -1) {
    all[index] = updatedWorkout;
    localStorage.setItem(KEYS.WORKOUTS, JSON.stringify(all));
  }
};

export const getFoodEntries = (userId: string): FoodEntry[] => {
  const data = localStorage.getItem(KEYS.FOOD);
  const all: FoodEntry[] = data ? JSON.parse(data) : [];
  return all.filter(f => f.userId === userId);
};

export const saveFoodEntry = (f: FoodEntry) => {
  const data = localStorage.getItem(KEYS.FOOD);
  const all: FoodEntry[] = data ? JSON.parse(data) : [];
  localStorage.setItem(KEYS.FOOD, JSON.stringify([f, ...all]));
};

export const getSteps = (userId: string): StepEntry[] => {
  const data = localStorage.getItem(KEYS.STEPS);
  const all: StepEntry[] = data ? JSON.parse(data) : [];
  return all.filter(s => s.userId === userId);
};

export const saveSteps = (userId: string, count: number, date: string) => {
  const data = localStorage.getItem(KEYS.STEPS);
  const all: StepEntry[] = data ? JSON.parse(data) : [];
  const existing = all.findIndex(s => s.userId === userId && s.date === date);
  
  if (existing !== -1) {
    all[existing].count = count;
  } else {
    all.push({ id: Math.random().toString(36).substr(2, 9), userId, count, date });
  }
  
  localStorage.setItem(KEYS.STEPS, JSON.stringify(all));
};

export const getUsers = (): User[] => {
  const data = localStorage.getItem(KEYS.ALL_USERS);
  if (!data) {
    const defaultUsers: User[] = [
      { id: 'trainer-1', name: 'Coach Alex', role: UserRole.TRAINER },
      { id: 'client-123', name: 'Fitness Enthusiast', role: UserRole.CLIENT, goal: 'Build Muscle', stepGoal: 10000 }
    ];
    localStorage.setItem(KEYS.ALL_USERS, JSON.stringify(defaultUsers));
    return defaultUsers;
  }
  return JSON.parse(data);
};

export const updateUser = (updatedUser: User) => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === updatedUser.id);
  if (index !== -1) {
    users[index] = updatedUser;
    localStorage.setItem(KEYS.ALL_USERS, JSON.stringify(users));
    
    // Also update current session if it's the same user
    const current = getCurrentUser();
    if (current && current.id === updatedUser.id) {
      localStorage.setItem(KEYS.USER, JSON.stringify(updatedUser));
    }
  }
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem(KEYS.USER);
  return data ? JSON.parse(data) : null;
};

export const login = (role: UserRole): User => {
  const users = getUsers();
  const id = role === UserRole.TRAINER ? 'trainer-1' : 'client-123';
  const user = users.find(u => u.id === id) || {
    id: id,
    name: role === UserRole.TRAINER ? 'Coach Alex' : 'Fitness Enthusiast',
    role: role,
    goal: role === UserRole.CLIENT ? 'Build Muscle' : undefined,
    stepGoal: 10000
  };
  localStorage.setItem(KEYS.USER, JSON.stringify(user));
  return user;
};

export const logout = () => {
  localStorage.removeItem(KEYS.USER);
};
