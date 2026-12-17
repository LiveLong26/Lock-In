
import { useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Screen, Heading, Card, Label } from '../../src/lib/ui';
import { colors } from '../../src/lib/theme';
import { useFitness } from '../../src/lib/store';
import type { WorkoutPlan } from '../../src/lib/store';

type Exercise = {
  name: string;
  muscle: string;
  equipment: string;
  level: string;
  instructions: string[];
  sets: number;
  reps: number;
};

const EXERCISES: Exercise[] = [
  { name: 'Barbell Bench Press', muscle: 'Chest', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: 8, instructions: ['Lie flat with your eyes under the bar.', 'Grip slightly wider than shoulder width and keep your feet planted.', 'Lower the bar with control to your mid-chest.', 'Press up until your arms are extended without bouncing the bar.'] },
  { name: 'Dumbbell Bench Press', muscle: 'Chest', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 10, instructions: ['Lie on a flat bench with a dumbbell in each hand.', 'Start with the weights above your chest.', 'Lower slowly until your elbows are just below the bench.', 'Press the weights up while keeping them controlled.'] },
  { name: 'Push-Up', muscle: 'Chest', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: 12, instructions: ['Start in a high plank with hands just wider than shoulders.', 'Keep your body in a straight line and brace your core.', 'Lower your chest toward the floor.', 'Push back up without letting your hips sag.'] },
  { name: 'Incline Dumbbell Press', muscle: 'Chest', equipment: 'Dumbbell', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Set the bench to a low incline.', 'Hold dumbbells just outside your upper chest.', 'Press upward while keeping your wrists stacked.', 'Lower slowly to the starting position.'] },
  { name: 'Lat Pulldown', muscle: 'Back', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 10, instructions: ['Sit tall and secure your thighs under the pads.', 'Grip the bar wider than shoulder width.', 'Pull toward your upper chest while driving elbows down.', 'Return slowly until your arms are extended.'] },
  { name: 'Seated Cable Row', muscle: 'Back', equipment: 'Cable', level: 'Beginner', sets: 3, reps: 10, instructions: ['Sit upright with knees slightly bent.', 'Pull the handle toward your lower ribs.', 'Squeeze your shoulder blades together.', 'Extend your arms slowly without rounding your back.'] },
  { name: 'Pull-Up', muscle: 'Back', equipment: 'Bodyweight', level: 'Advanced', sets: 3, reps: 6, instructions: ['Hang from a stable bar with an overhand grip.', 'Brace your core and pull your chest toward the bar.', 'Avoid swinging or kicking.', 'Lower with control to a full hang.'] },
  { name: 'One-Arm Dumbbell Row', muscle: 'Back', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 10, instructions: ['Support one hand on a bench and keep your back flat.', 'Hold the dumbbell beneath your shoulder.', 'Pull your elbow toward your hip.', 'Lower slowly and repeat on both sides.'] },
  { name: 'Overhead Press', muscle: 'Shoulders', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: 8, instructions: ['Stand with the bar at upper-chest height.', 'Brace your core and squeeze your glutes.', 'Press overhead while moving your head slightly back.', 'Lower the bar under control.'] },
  { name: 'Dumbbell Lateral Raise', muscle: 'Shoulders', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 12, instructions: ['Stand with light dumbbells by your sides.', 'Keep a slight bend in your elbows.', 'Raise arms outward to about shoulder height.', 'Lower slowly without swinging.'] },
  { name: 'Face Pull', muscle: 'Shoulders', equipment: 'Cable', level: 'Beginner', sets: 3, reps: 12, instructions: ['Set a cable rope around face height.', 'Pull the rope toward your forehead.', 'Separate your hands and squeeze your rear shoulders.', 'Return slowly while keeping tension.'] },
  { name: 'Barbell Curl', muscle: 'Biceps', equipment: 'Barbell', level: 'Beginner', sets: 3, reps: 10, instructions: ['Stand tall holding the bar with palms forward.', 'Keep elbows close to your sides.', 'Curl the bar without swinging your torso.', 'Lower slowly to the starting position.'] },
  { name: 'Hammer Curl', muscle: 'Biceps', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 10, instructions: ['Hold dumbbells with palms facing inward.', 'Keep elbows near your ribs.', 'Curl the weights toward your shoulders.', 'Lower slowly while keeping wrists neutral.'] },
  { name: 'Triceps Pushdown', muscle: 'Triceps', equipment: 'Cable', level: 'Beginner', sets: 3, reps: 12, instructions: ['Stand facing a high cable with elbows tucked in.', 'Push the handle down until arms are straight.', 'Keep upper arms still.', 'Return slowly until forearms are near parallel to the floor.'] },
  { name: 'Overhead Triceps Extension', muscle: 'Triceps', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 10, instructions: ['Hold one dumbbell overhead with both hands.', 'Keep elbows pointing forward.', 'Bend elbows to lower the weight behind your head.', 'Extend your arms without arching your back.'] },
  { name: 'Goblet Squat', muscle: 'Legs', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 10, instructions: ['Hold a dumbbell close to your chest.', 'Stand with feet around shoulder width.', 'Sit down between your hips while keeping your chest up.', 'Drive through your feet to stand.'] },
  { name: 'Barbell Back Squat', muscle: 'Legs', equipment: 'Barbell', level: 'Advanced', sets: 3, reps: 8, instructions: ['Set the bar securely across your upper back.', 'Brace your core and stand with feet shoulder width.', 'Sit down with knees tracking over your toes.', 'Drive through the floor to stand tall.'] },
  { name: 'Leg Press', muscle: 'Legs', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 12, instructions: ['Sit with your back supported and feet shoulder width on the platform.', 'Unlock the safety handles.', 'Lower the platform until knees are comfortably bent.', 'Press through your feet without locking your knees.'] },
  { name: 'Romanian Deadlift', muscle: 'Legs', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Stand holding the bar in front of your thighs.', 'Keep a slight bend in your knees and push hips back.', 'Lower the bar along your legs while keeping your back neutral.', 'Drive hips forward to return upright.'] },
  { name: 'Walking Lunge', muscle: 'Legs', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: 10, instructions: ['Stand tall with feet hip width apart.', 'Step forward and lower until both knees are bent.', 'Keep your front knee aligned with your foot.', 'Push through the front foot and step through.'] },
  { name: 'Standing Calf Raise', muscle: 'Legs', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 15, instructions: ['Stand with the balls of your feet on the platform.', 'Lower your heels for a comfortable stretch.', 'Rise onto your toes as high as possible.', 'Pause briefly and lower with control.'] },
  { name: 'Plank', muscle: 'Core', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: 30, instructions: ['Place forearms on the floor with elbows under shoulders.', 'Extend legs and keep your body in a straight line.', 'Brace your abs and squeeze your glutes.', 'Hold without letting your hips sag or rise.'] },
  { name: 'Crunch', muscle: 'Core', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: 15, instructions: ['Lie on your back with knees bent.', 'Place hands lightly beside your head.', 'Lift your shoulder blades using your abs.', 'Lower slowly without pulling on your neck.'] },
  { name: 'Hanging Knee Raise', muscle: 'Core', equipment: 'Bodyweight', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Hang from a stable bar with shoulders engaged.', 'Brace your core and raise your knees toward your chest.', 'Avoid swinging your body.', 'Lower your legs slowly.'] },
  { name: 'Decline Dumbbell Press', muscle: 'Chest', equipment: 'Dumbbell', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Set a bench to a slight decline and secure your feet.', 'Hold dumbbells above your lower chest.', 'Lower with control to a comfortable depth.', 'Press back up smoothly.'] },
  { name: 'Cable Chest Fly', muscle: 'Chest', equipment: 'Cable', level: 'Beginner', sets: 3, reps: 12, instructions: ['Set cable handles around chest height.', 'Step forward with a soft bend in your elbows.', 'Bring your hands together in front of your chest.', 'Open your arms slowly.'] },
  { name: 'Chest Dip', muscle: 'Chest', equipment: 'Bodyweight', level: 'Advanced', sets: 3, reps: 8, instructions: ['Grip stable parallel bars and support your body.', 'Lean your chest slightly forward.', 'Lower only as far as your shoulders comfortably allow.', 'Press back up with control.'] },
  { name: 'Chest Press Machine', muscle: 'Chest', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 10, instructions: ['Adjust the seat so handles line up with mid-chest.', 'Keep your back against the pad.', 'Press the handles forward smoothly.', 'Return slowly.'] },
  { name: 'Straight-Arm Pulldown', muscle: 'Back', equipment: 'Cable', level: 'Beginner', sets: 3, reps: 12, instructions: ['Stand facing a high cable with arms extended.', 'Brace your core and keep a slight elbow bend.', 'Pull the bar down toward your thighs.', 'Return slowly without swinging.'] },
  { name: 'Chest-Supported Row', muscle: 'Back', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 10, instructions: ['Set the chest pad and reach for the handles.', 'Keep your chest against the pad.', 'Pull elbows back and squeeze your shoulder blades.', 'Extend your arms slowly.'] },
  { name: 'Assisted Pull-Up', muscle: 'Back', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 8, instructions: ['Set the assistance level and step onto the platform.', 'Grip the bar and brace your core.', 'Pull your chest toward the bar.', 'Lower slowly.'] },
  { name: 'T-Bar Row', muscle: 'Back', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Stand over the bar with knees slightly bent.', 'Hinge at your hips and keep your back neutral.', 'Pull the handle toward your torso.', 'Lower with control.'] },
  { name: 'Arnold Press', muscle: 'Shoulders', equipment: 'Dumbbell', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Hold dumbbells in front of your shoulders, palms facing you.', 'Brace your core and rotate palms forward as you press.', 'Press overhead without arching your back.', 'Reverse slowly.'] },
  { name: 'Reverse Pec Deck', muscle: 'Shoulders', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 12, instructions: ['Adjust the seat and face the machine pad.', 'Hold handles with a soft bend in your elbows.', 'Move arms outward and squeeze rear shoulders.', 'Return slowly.'] },
  { name: 'Front Raise', muscle: 'Shoulders', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 12, instructions: ['Stand tall with dumbbells in front of your thighs.', 'Raise arms to shoulder height.', 'Keep your torso still.', 'Lower slowly.'] },
  { name: 'Cable Lateral Raise', muscle: 'Shoulders', equipment: 'Cable', level: 'Intermediate', sets: 3, reps: 12, instructions: ['Stand beside a low cable pulley.', 'Hold the handle with the outside hand.', 'Raise your arm out to shoulder height.', 'Lower slowly.'] },
  { name: 'Preacher Curl', muscle: 'Biceps', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 10, instructions: ['Set upper arms securely on the preacher pad.', 'Grip handles with palms facing up.', 'Curl without lifting your elbows.', 'Lower slowly.'] },
  { name: 'Incline Dumbbell Curl', muscle: 'Biceps', equipment: 'Dumbbell', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Sit back on an incline bench with arms hanging.', 'Keep elbows still and palms facing forward.', 'Curl dumbbells toward your shoulders.', 'Lower slowly.'] },
  { name: 'Cable Curl', muscle: 'Biceps', equipment: 'Cable', level: 'Beginner', sets: 3, reps: 12, instructions: ['Attach a straight bar to a low cable.', 'Stand tall with elbows near your sides.', 'Curl the bar toward your shoulders.', 'Lower slowly.'] },
  { name: 'Close-Grip Bench Press', muscle: 'Triceps', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: 8, instructions: ['Lie on a bench and grip slightly narrower than shoulder width.', 'Keep wrists stacked and elbows comfortable.', 'Lower the bar under control.', 'Press up while keeping shoulders stable.'] },
  { name: 'Triceps Pushdown', muscle: 'Triceps', equipment: 'Cable', level: 'Beginner', sets: 3, reps: 12, instructions: ['Attach a rope or bar to a high cable.', 'Keep elbows close to your sides.', 'Extend elbows to push the handle down.', 'Return slowly.'] },
  { name: 'Triceps Dip', muscle: 'Triceps', equipment: 'Bodyweight', level: 'Intermediate', sets: 3, reps: 8, instructions: ['Use stable parallel bars or an assisted dip machine.', 'Keep torso mostly upright.', 'Lower within a comfortable shoulder range.', 'Press back up smoothly.'] },
  { name: 'Leg Extension', muscle: 'Legs', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 12, instructions: ['Adjust the pad to rest above your ankles.', 'Sit with your back supported.', 'Straighten your knees without kicking.', 'Lower slowly.'] },
  { name: 'Seated Leg Curl', muscle: 'Legs', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 12, instructions: ['Adjust the machine to line up with your knee joint.', 'Place the pad comfortably above your ankles.', 'Curl your heels down and back.', 'Return slowly.'] },
  { name: 'Hip Thrust', muscle: 'Legs', equipment: 'Barbell', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Rest upper back against a stable bench.', 'Position a padded bar across your hips.', 'Drive through your feet and raise your hips.', 'Pause, then lower with control.'] },
  { name: 'Bulgarian Split Squat', muscle: 'Legs', equipment: 'Dumbbell', level: 'Intermediate', sets: 3, reps: 8, instructions: ['Stand in front of a bench and place one foot behind you.', 'Keep your torso steady and lower under control.', 'Keep front knee tracking over your foot.', 'Push through the front foot to stand.'] },
  { name: 'Dumbbell Step-Up', muscle: 'Legs', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 10, instructions: ['Stand facing a stable platform.', 'Place one full foot on the platform.', 'Drive through that foot to stand up.', 'Step down slowly and repeat both sides.'] },
  { name: 'Glute Bridge', muscle: 'Legs', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: 15, instructions: ['Lie on your back with knees bent and feet flat.', 'Brace your core and squeeze your glutes.', 'Lift hips until shoulders, hips and knees align.', 'Lower slowly.'] },
  { name: 'Hanging Leg Raise', muscle: 'Core', equipment: 'Bodyweight', level: 'Advanced', sets: 3, reps: 8, instructions: ['Hang from a stable bar with shoulders engaged.', 'Brace your core and raise your legs.', 'Avoid swinging.', 'Lower slowly.'] },
  { name: 'Dead Bug', muscle: 'Core', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: 10, instructions: ['Lie on your back with arms up and knees bent.', 'Brace your core and keep lower back gently against floor.', 'Extend opposite arm and leg slowly.', 'Return and alternate sides.'] },
  { name: 'Russian Twist', muscle: 'Core', equipment: 'Bodyweight', level: 'Beginner', sets: 3, reps: 16, instructions: ['Sit with knees bent and lean back slightly.', 'Keep chest lifted and core braced.', 'Rotate shoulders side to side.', 'Move smoothly.'] },
  { name: 'Cable Woodchop', muscle: 'Core', equipment: 'Cable', level: 'Intermediate', sets: 3, reps: 10, instructions: ['Set a cable handle around shoulder height.', 'Stand sideways with feet stable.', 'Rotate through your torso to guide handle diagonally.', 'Return slowly and repeat both sides.'] },
  { name: 'Back Extension', muscle: 'Back', equipment: 'Machine', level: 'Beginner', sets: 3, reps: 12, instructions: ['Adjust the bench so hips are supported.', 'Cross arms or hold them at your chest.', 'Hinge forward while keeping spine neutral.', 'Raise until aligned with legs; do not overextend.'] },
  { name: 'Farmer Carry', muscle: 'Shoulders', equipment: 'Dumbbell', level: 'Beginner', sets: 3, reps: 30, instructions: ['Hold a pair of dumbbells at your sides.', 'Stand tall and brace your core.', 'Walk with short, controlled steps.', 'Set weights down safely.'] },
];

const MUSCLES = [
  'All', 'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs', 'Core',
];

const EQUIPMENT = [
  'All', 'Dumbbell', 'Barbell', 'Machine', 'Cable', 'Bodyweight',
];

export default function Exercises() {
  const { plans, addExerciseToPlan } = useFitness();

  const [search, setSearch] = useState('');
  const [muscle, setMuscle] = useState('All');
  const [equipment, setEquipment] = useState('All');
  const [selected, setSelected] = useState<Exercise | null>(null);
  const [choosePlan, setChoosePlan] = useState(false);

  const filtered = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return EXERCISES.filter(exercise => {
      const matchesMuscle =
        muscle === 'All' || exercise.muscle === muscle;

      const matchesEquipment =
        equipment === 'All' || exercise.equipment === equipment;

      const matchesSearch =
        exercise.name.toLowerCase().includes(searchText);

      return matchesMuscle && matchesEquipment && matchesSearch;
    });
  }, [search, muscle, equipment]);

  const closeModal = () => {
    setSelected(null);
    setChoosePlan(false);
  };

  const addToPlan = (plan: WorkoutPlan) => {
    if (!selected) return;

    const exerciseName = selected.name;

    addExerciseToPlan(plan.id, {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: exerciseName,
      sets: selected.sets,
      reps: selected.reps,
    });

    closeModal();

    Alert.alert(
      'Exercise added',
      `${exerciseName} was added to ${plan.name}.`
    );
  };

  const renderChip = (
    label: string,
    active: boolean,
    onPress: () => void
  ) => (
    <Pressable
      key={label}
      onPress={onPress}
      style={{
        paddingHorizontal: 12,
        paddingVertical: 9,
        borderRadius: 18,
        backgroundColor: active ? colors.accentDark : colors.surface2,
        borderWidth: 1,
        borderColor: active ? colors.accent : colors.border,
        marginRight: 7,
        marginBottom: 7,
      }}
    >
      <Text
        style={{
          color: active ? colors.accent : colors.muted,
          fontSize: 11,
          fontWeight: '800',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Heading
          eyebrow="MOVEMENT DATABASE"
          title="Exercise library"
          subtitle={`${EXERCISES.length} exercises · Find movements and add them to your plans.`}
        />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search exercises..."
          placeholderTextColor={colors.muted}
          style={{
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: 13,
            padding: 15,
            marginBottom: 17,
          }}
        />

        <Label>MUSCLE GROUP</Label>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginTop: 10,
            marginBottom: 10,
          }}
        >
          {MUSCLES.map(item =>
            renderChip(item, muscle === item, () => setMuscle(item))
          )}
        </View>

        <Label>EQUIPMENT</Label>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            marginTop: 10,
            marginBottom: 12,
          }}
        >
          {EQUIPMENT.map(item =>
            renderChip(item, equipment === item, () => setEquipment(item))
          )}
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              color: colors.text,
              fontSize: 16,
              fontWeight: '900',
            }}
          >
            EXERCISES
          </Text>

          <Text style={{ color: colors.muted, fontSize: 12 }}>
            {filtered.length} results
          </Text>
        </View>

        {filtered.length === 0 ? (
          <Card>
            <Text style={{ color: colors.muted }}>
              No exercises found. Try another search or filter.
            </Text>
          </Card>
        ) : (
          filtered.map((exercise, index) => (
            <Pressable
              key={`${exercise.name}-${index}`}
              onPress={() => {
                setChoosePlan(false);
                setSelected(exercise);
              }}
            >
              <Card style={{ marginBottom: 9 }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text
                      style={{
                        color: colors.text,
                        fontSize: 15,
                        fontWeight: '900',
                      }}
                    >
                      {exercise.name}
                    </Text>

                    <Text
                      style={{
                        color: colors.muted,
                        fontSize: 12,
                        marginTop: 5,
                      }}
                    >
                      {exercise.muscle} · {exercise.equipment}
                    </Text>
                  </View>

                  <View
                    style={{
                      backgroundColor: colors.accentDark,
                      paddingHorizontal: 10,
                      paddingVertical: 7,
                      borderRadius: 10,
                    }}
                  >
                    <Text
                      style={{
                        color: colors.accent,
                        fontSize: 10,
                        fontWeight: '900',
                      }}
                    >
                      {exercise.sets} × {exercise.reps}
                    </Text>
                  </View>
                </View>

                <Text
                  style={{
                    color: colors.accent,
                    fontSize: 11,
                    fontWeight: '800',
                    marginTop: 12,
                  }}
                >
                  VIEW INSTRUCTIONS →
                </Text>
              </Card>
            </Pressable>
          ))
        )}

        <View style={{ height: 24 }} />
      </ScrollView>

      <Modal
        visible={selected !== null}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            backgroundColor: '#00000099',
          }}
        >
          <View
            style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              borderColor: colors.border,
              borderWidth: 1,
              padding: 22,
              maxHeight: '82%',
            }}
          >
            {choosePlan ? (
              <>
                <Text
                  style={{
                    color: colors.text,
                    fontSize: 22,
                    fontWeight: '900',
                    marginBottom: 8,
                  }}
                >
                  Choose a plan
                </Text>

                <Text style={{ color: colors.muted, marginBottom: 16 }}>
                  Add {selected?.name} to:
                </Text>

                {plans.length === 0 ? (
                  <View style={{ paddingVertical: 15 }}>
                    <Text style={{ color: colors.muted, lineHeight: 21 }}>
                      You haven't created a workout plan yet. Create one in
                      the Plans tab first.
                    </Text>
                  </View>
                ) : (
                  <ScrollView
                    keyboardShouldPersistTaps="always"
                    nestedScrollEnabled
                  >
                    {plans.map(plan => (
                      <Pressable
                        key={plan.id}
                        onPress={() => addToPlan(plan)}
                        style={{
                          backgroundColor: colors.surface2,
                          borderRadius: 12,
                          padding: 16,
                          marginBottom: 9,
                          borderWidth: 1,
                          borderColor: colors.border,
                        }}
                      >
                        <Text
                          style={{
                            color: colors.text,
                            fontWeight: '800',
                            fontSize: 15,
                          }}
                        >
                          {plan.name}
                        </Text>

                        <Text
                          style={{
                            color: colors.muted,
                            fontSize: 11,
                            marginTop: 5,
                          }}
                        >
                          {(plan.exercises || []).length} exercises
                          {' · '}
                          {(plan.days || []).join(', ')}
                        </Text>

                        <Text
                          style={{
                            color: colors.accent,
                            fontSize: 11,
                            fontWeight: '900',
                            marginTop: 10,
                          }}
                        >
                          ADD TO THIS PLAN →
                        </Text>
                      </Pressable>
                    ))}
                  </ScrollView>
                )}

                <Pressable
                  onPress={() => setChoosePlan(false)}
                  style={{
                    padding: 16,
                    alignItems: 'center',
                    marginTop: 8,
                  }}
                >
                  <Text
                    style={{ color: colors.muted, fontWeight: '800' }}
                  >
                    BACK
                  </Text>
                </Pressable>
              </>
            ) : (
              selected && (
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  keyboardShouldPersistTaps="always"
                >
                  <Text
                    style={{
                      color: colors.accent,
                      fontSize: 10,
                      fontWeight: '900',
                      letterSpacing: 2,
                    }}
                  >
                    {selected.muscle.toUpperCase()} · {selected.level.toUpperCase()}
                  </Text>

                  <Text
                    style={{
                      color: colors.text,
                      fontSize: 24,
                      fontWeight: '900',
                      marginTop: 8,
                    }}
                  >
                    {selected.name}
                  </Text>

                  <Text style={{ color: colors.muted, marginTop: 5 }}>
                    {selected.equipment} · Suggested starting point:{' '}
                    {selected.sets} sets × {selected.reps} reps
                  </Text>

                  <Text
                    style={{
                      color: colors.text,
                      fontSize: 15,
                      fontWeight: '900',
                      marginTop: 24,
                      marginBottom: 12,
                    }}
                  >
                    HOW TO PERFORM
                  </Text>

                  {selected.instructions.map((step, index) => (
                    <View
                      key={`${selected.name}-step-${index}`}
                      style={{
                        flexDirection: 'row',
                        marginBottom: 12,
                      }}
                    >
                      <Text
                        style={{
                          color: colors.accent,
                          fontWeight: '900',
                          width: 25,
                        }}
                      >
                        {index + 1}.
                      </Text>

                      <Text
                        style={{
                          color: colors.text,
                          flex: 1,
                          lineHeight: 20,
                        }}
                      >
                        {step}
                      </Text>
                    </View>
                  ))}

                  <Pressable
                    onPress={() => setChoosePlan(true)}
                    style={{
                      backgroundColor: colors.accent,
                      padding: 17,
                      borderRadius: 13,
                      alignItems: 'center',
                      marginTop: 16,
                    }}
                  >
                    <Text
                      style={{
                        color: '#10150C',
                        fontWeight: '900',
                      }}
                    >
                      ADD TO WORKOUT PLAN
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={closeModal}
                    style={{
                      padding: 15,
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        color: colors.muted,
                        fontWeight: '800',
                      }}
                    >
                      CLOSE
                    </Text>
                  </Pressable>
                </ScrollView>
              )
            )}
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
