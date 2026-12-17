import { useState } from 'react';
import { Alert, ScrollView, Text, TextInput, View, Pressable } from 'react-native';
import { Screen, Heading, Card, Label, PrimaryButton } from '../../src/lib/ui';
import { colors } from '../../src/lib/theme';
import { useFitness } from '../../src/lib/store';

const choices = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
type PlanTemplate = { name: string; description: string; days: string[]; exercises: [string, number, number][] };
const templates: PlanTemplate[] = [
  { name:'Push / Pull / Legs', description:'Three focused sessions covering pushing, pulling and lower-body movements.', days:['Monday','Wednesday','Friday'], exercises:[['Barbell Bench Press',3,8],['Overhead Press',3,8],['Triceps Pushdown',3,12],['Lat Pulldown',3,10],['Seated Cable Row',3,10],['Hammer Curl',3,10],['Barbell Back Squat',3,8],['Romanian Deadlift',3,10],['Standing Calf Raise',3,15]] },
  { name:'Upper / Lower', description:'Four days alternating upper-body and lower-body training.', days:['Monday','Tuesday','Thursday','Friday'], exercises:[['Dumbbell Bench Press',3,10],['One-Arm Dumbbell Row',3,10],['Dumbbell Lateral Raise',3,12],['Goblet Squat',3,10],['Romanian Deadlift',3,10],['Standing Calf Raise',3,15],['Incline Dumbbell Press',3,10],['Lat Pulldown',3,10],['Barbell Curl',3,10],['Leg Press',3,12],['Seated Leg Curl',3,12],['Plank',3,30]] },
  { name:'Full Body Beginner', description:'A balanced three-day routine with straightforward movements.', days:['Monday','Wednesday','Friday'], exercises:[['Goblet Squat',3,10],['Dumbbell Bench Press',3,10],['Lat Pulldown',3,10],['Romanian Deadlift',2,10],['Dumbbell Lateral Raise',2,12],['Plank',3,30]] },
  { name:'Bro Split', description:'A five-day routine with a different main muscle group each day.', days:['Monday','Tuesday','Wednesday','Thursday','Friday'], exercises:[['Barbell Bench Press',3,8],['Incline Dumbbell Press',3,10],['Lat Pulldown',3,10],['Seated Cable Row',3,10],['Overhead Press',3,8],['Dumbbell Lateral Raise',3,12],['Barbell Curl',3,10],['Triceps Pushdown',3,12],['Barbell Back Squat',3,8],['Leg Press',3,12]] },
  { name:'Home Bodyweight', description:'A no-gym routine using bodyweight exercises.', days:['Monday','Wednesday','Saturday'], exercises:[['Push-Up',3,12],['Walking Lunge',3,10],['Pull-Up',3,6],['Glute Bridge',3,15],['Crunch',3,15],['Plank',3,30]] },
  { name:'Dumbbell Only', description:'A flexible full-body routine using dumbbells and bodyweight.', days:['Monday','Thursday'], exercises:[['Dumbbell Bench Press',3,10],['One-Arm Dumbbell Row',3,10],['Goblet Squat',3,10],['Arnold Press',3,10],['Hammer Curl',3,10],['Overhead Triceps Extension',3,10],['Dead Bug',3,10]] },
];

export default function Plans() {
  const { plans, addPlan, deletePlan } = useFitness();
  const [name,setName] = useState(''); const [days,setDays] = useState<string[]>([]); const [exercise,setExercise] = useState('');
  const toggle = (day:string) => setDays(old => old.includes(day) ? old.filter(x=>x!==day) : [...old,day]);
  const create = () => {
    if (!name.trim()) { Alert.alert('Name your plan'); return; }
    if (!days.length) { Alert.alert('Choose at least one day'); return; }
    addPlan({name:name.trim(),days,exercises:exercise.trim()?[{id:Date.now().toString(),name:exercise.trim(),sets:3,reps:10}]:[]});
    setName(''); setDays([]); setExercise(''); Alert.alert('Plan created','Your plan is saved on this device.');
  };
  const addTemplate = (template:typeof templates[number]) => {
    if (plans.some(p=>p.name===template.name)) { Alert.alert('Already added',`${template.name} is already in Your Plans.`); return; }
    addPlan({name:template.name,days:template.days,exercises:template.exercises.map((item,index)=>({id:`${Date.now()}-${index}`,name:item[0],sets:item[1],reps:item[2]}))});
    Alert.alert('Plan added',`${template.name} has been added to Your Plans.`);
  };
  return <Screen><ScrollView showsVerticalScrollIndicator={false}>
    <Heading eyebrow="YOUR ROUTINE" title="Workout plans" subtitle="Choose a ready-made routine or build your own." />
    <Text style={{color:colors.text,fontSize:17,fontWeight:'900',marginBottom:10}}>STARTER WORKOUT PLANS</Text>
    {templates.map(t=><Card key={t.name}><Text style={{color:colors.text,fontSize:16,fontWeight:'900'}}>{t.name}</Text><Text style={{color:colors.muted,fontSize:12,lineHeight:18,marginTop:6}}>{t.description}</Text><Text style={{color:colors.accent,fontSize:11,fontWeight:'800',marginTop:9}}>{t.days.join('  ·  ')}</Text><Text style={{color:colors.muted,fontSize:11,marginTop:5}}>{t.exercises.length} exercises</Text><Pressable onPress={()=>addTemplate(t)} style={{backgroundColor:colors.accentDark,borderColor:colors.accent,borderWidth:1,borderRadius:11,padding:12,alignItems:'center',marginTop:13}}><Text style={{color:colors.accent,fontWeight:'900',fontSize:11}}>ADD THIS PLAN</Text></Pressable></Card>)}
    <Card><Label>CREATE A CUSTOM PLAN</Label><TextInput value={name} onChangeText={setName} placeholder="Plan name · e.g. My 4-Day Routine" placeholderTextColor={colors.muted} style={{color:colors.text,backgroundColor:colors.surface2,padding:14,borderRadius:10,marginTop:12,marginBottom:15}}/><Label>TRAINING DAYS</Label><View style={{flexDirection:'row',flexWrap:'wrap',gap:7,marginTop:10,marginBottom:15}}>{choices.map(d=><Pressable key={d} onPress={()=>toggle(d)} style={{paddingHorizontal:11,paddingVertical:9,borderRadius:18,backgroundColor:days.includes(d)?colors.accentDark:colors.surface2,borderWidth:1,borderColor:days.includes(d)?colors.accent:colors.border}}><Text style={{color:days.includes(d)?colors.accent:colors.text,fontSize:11,fontWeight:'700'}}>{d.slice(0,3)}</Text></Pressable>)}</View><Label>FIRST EXERCISE (OPTIONAL)</Label><TextInput value={exercise} onChangeText={setExercise} placeholder="e.g. Bench press" placeholderTextColor={colors.muted} style={{color:colors.text,backgroundColor:colors.surface2,padding:13,borderRadius:10,marginTop:9,marginBottom:16}}/><PrimaryButton title="CREATE WORKOUT PLAN" onPress={create}/></Card>
    <Text style={{color:colors.text,fontSize:18,fontWeight:'900',marginVertical:12}}>YOUR PLANS · {plans.length}</Text>
    {plans.length===0?<Card><Text style={{color:colors.muted}}>No plans yet. Add a starter plan or create your own above.</Text></Card>:plans.map(p=><Card key={p.id}><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><Text style={{color:colors.text,fontSize:17,fontWeight:'900',flex:1}}>{p.name}</Text><Pressable onPress={()=>Alert.alert('Delete plan?',`Remove ${p.name}?`,[{text:'Cancel',style:'cancel'},{text:'Delete',style:'destructive',onPress:()=>deletePlan(p.id)}])}><Text style={{color:colors.danger,fontWeight:'800'}}>DELETE</Text></Pressable></View><Text style={{color:colors.muted,fontSize:12,marginTop:8}}>{p.days.join('  ·  ')}</Text><Text style={{color:colors.accent,fontSize:12,marginTop:8}}>{p.exercises.length?p.exercises.map(e=>`${e.name} (${e.sets}×${e.reps})`).join('  ·  '):'Add exercises from the Exercise Library'}</Text></Card>)}
  </ScrollView></Screen>;
}
