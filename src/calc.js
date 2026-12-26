export function calculateDailyTargets(profile) {
  const { weight, height, age, gender, activity } = profile;

  if (!weight || !height || !age) {
    return { calories: 2000, protein: 100, fat: 65, carbs: 250 };
  }

/////  Миффлина-Сан-Жеора
  let bmr = 0;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else 
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  


  let factor = 1.2;
  if (activity === 'moderate') {
    factor = 1.375;
  } else if (activity === 'active') 
    factor = 1.55;
  

  const calories = Math.round(bmr * factor);

 

  const protein = Math.round((calories * 0.25) / 4);   //  25
  const fat = Math.round((calories * 0.30) / 9);       //30
  const carbs = Math.round((calories * 0.45) / 4);    // 45

  return { calories, protein, fat, carbs };
}
