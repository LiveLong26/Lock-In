import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, isSupabaseConfigured } from './supabase';

export type PlanExercise = { id: string; name: string; sets: number; reps: number };
export type WorkoutPlan = { id: string; name: string; days: string[]; exercises: PlanExercise[]; createdAt: string };
export type LoggedExercise = { id: string; name: string; sets: number; reps: number; weight: number };
export type Workout = { id: string; date: string; durationMinutes: number; exercises: LoggedExercise[] };
type Store = { plans: WorkoutPlan[]; workouts: Workout[]; addPlan: (p: Omit<WorkoutPlan,'id'|'createdAt'>) => void; addExerciseToPlan: (planId: string, exercise: PlanExercise) => void; deletePlan: (id:string)=>void; addWorkout:(w:Omit<Workout,'id'|'date'>)=>void; clearData:()=>Promise<void>; ready:boolean; syncing:boolean };
type SavedData = { plans: WorkoutPlan[]; workouts: Workout[] };
const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
 const [plans,setPlans] = useState<WorkoutPlan[]>([]);
 const [workouts,setWorkouts] = useState<Workout[]>([]);
 const [ready,setReady] = useState(false);
 const [syncing,setSyncing] = useState(false);
 const [userId,setUserId] = useState<string|null>(null);
 const storageKey = `repforge:v1:${userId || 'guest'}`;

 // Follow the signed-in account and load that account's private cloud data.
 useEffect(() => {
   if (!isSupabaseConfigured) { setReady(true); return; }
   let alive = true;
   const loadAccount = async (id: string|null) => {
     setReady(false); setUserId(id);
     const key = `repforge:v1:${id || 'guest'}`;
     let local: SavedData = { plans: [], workouts: [] };
     try { const raw = await AsyncStorage.getItem(key); if (raw) local = JSON.parse(raw); } catch {}
     if (id) {
       setSyncing(true);
       const { data, error } = await supabase.from('user_workout_data').select('plans,workouts').eq('user_id',id).maybeSingle();
       if (!alive) return;
       if (!error && data) {
         local = { plans: data.plans || [], workouts: data.workouts || [] };
       } else if (!error && !data) {
         await supabase.from('user_workout_data').upsert({ user_id:id, plans:local.plans, workouts:local.workouts, updated_at:new Date().toISOString() });
       }
       setSyncing(false);
     }
     if (!alive) return;
     setPlans(local.plans || []); setWorkouts(local.workouts || []); setReady(true);
   };
   supabase.auth.getSession().then(({data}) => loadAccount(data.session?.user.id || null));
   const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => { loadAccount(session?.user.id || null); });
   return () => { alive = false; listener.subscription.unsubscribe(); };
 }, []);

 // Keep a device copy and sync changes to the signed-in user's own row.
 useEffect(() => {
   if (!ready) return;
   const saved: SavedData = { plans, workouts };
   AsyncStorage.setItem(storageKey, JSON.stringify(saved)).catch(() => {});
   if (userId && isSupabaseConfigured) {
     const timer = setTimeout(async () => {
       setSyncing(true);
       await supabase.from('user_workout_data').upsert({ user_id:userId, plans, workouts, updated_at:new Date().toISOString() });
       setSyncing(false);
     }, 700);
     return () => clearTimeout(timer);
   }
 }, [plans,workouts,ready,userId,storageKey]);

 const value = useMemo<Store>(()=>({plans,workouts,ready,syncing,
   addPlan:p=>setPlans(old=>[{...p,id:Date.now().toString(),createdAt:new Date().toISOString()},...old]),
   addExerciseToPlan:(planId,exercise)=>setPlans(old=>old.map(p=>p.id===planId?{...p,exercises:[...p.exercises,exercise]}:p)),
   deletePlan:id=>setPlans(old=>old.filter(p=>p.id!==id)),
   addWorkout:w=>setWorkouts(old=>[{...w,id:Date.now().toString(),date:new Date().toISOString()},...old]),
   clearData:async()=>{setPlans([]);setWorkouts([]);await AsyncStorage.removeItem(storageKey);if(userId&&isSupabaseConfigured) await supabase.from('user_workout_data').upsert({user_id:userId,plans:[],workouts:[],updated_at:new Date().toISOString()});}
 }),[plans,workouts,ready,syncing,storageKey,userId]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useFitness(){ const value=useContext(StoreContext); if(!value) throw new Error('useFitness must be used inside StoreProvider'); return value; }
