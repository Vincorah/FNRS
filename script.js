function startOnboarding() {
    const hero = document.getElementById('hero');
    const onboarding = document.getElementById('onboarding');
    hero.style.display = 'none';
    onboarding.classList.add('active');
}
function generatePlan(event) {
    event.preventDefault();
    const age = parseInt(document.getElementById('age').value);
    const weight = parseInt(document.getElementById('weight').value);
    const height = parseInt(document.getElementById('height').value);
    const goal = document.getElementById('goal').value;
    // Simple BMR Calc (Mifflin-St Jeor)
    let bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    let tdee = bmr * 1.55; // Moderate activity
    // BMI Calc
    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    let calories = tdee;
    if (goal === 'lose') calories -= 500;
    if (goal === 'gain') calories += 300;
    // Macros
    const protein = weight * 2.2; // roughly 1g per lb
    const fat = (calories * 0.25) / 9;
    const carbs = (calories - (protein * 4) - (fat * 9)) / 4;
    // Update DOM
    document.getElementById('calDisplay').textContent = Math.round(calories);
    document.getElementById('bmiDisplay').textContent = bmi;
    document.getElementById('proteinDisplay').textContent = `${Math.round(protein)}g`;
    document.getElementById('carbsDisplay').textContent = `${Math.round(carbs)}g`;
    document.getElementById('fatDisplay').textContent = `${Math.round(fat)}g`;
    // Generate Lists
    renderWorkout(goal);
    renderMeals(goal);
    // Switch View
    document.getElementById('onboarding').style.display = 'none';
    document.getElementById('dashboard').classList.add('active');
    document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
}
function renderWorkout(goal) {
    const list = document.getElementById('workoutList');
    let exercises = [];
    if (goal === 'lose') {
        exercises = [
            { name: 'HIIT Sprints', meta: '20 mins' },
            { name: 'Burpees', meta: '4 sets x 15' },
            { name: 'Kettlebell Swings', meta: '4 sets x 20' }
        ];
    } else if (goal === 'gain') {
        exercises = [
            { name: 'Bench Press', meta: '4 sets x 8-10' },
            { name: 'Incline Dumbbell Press', meta: '3 sets x 10' },
            { name: 'Overhead Press', meta: '3 sets x 12' },
            { name: 'Tricep Pushdowns', meta: '3 sets x 15' }
        ];
    } else {
        exercises = [
            { name: 'Push Ups', meta: '3 sets x Failure' },
            { name: 'Pull Ups', meta: '3 sets x 10' },
            { name: 'Air Sqats', meta: '4 sets x 25' }
        ];
    }
    list.innerHTML = exercises.map(ex => `
        <div class="list-item">
            <span class="item-name">${ex.name}</span>
            <span class="item-meta">${ex.meta}</span>
        </div>
    `).join('');
}
function renderMeals(goal) {
    const list = document.getElementById('mealList');
    // Placeholder - in a real app this would be more dynamic
    const suggestions = [
        { name: 'Breakfast', meta: 'Oatmeal + Whey Protein' },
        { name: 'Lunch', meta: 'Chicken Breast + Rice + Broccoli' },
        { name: 'Dinner', meta: 'Salmon + Sweet Potato' },
        { name: 'Snack', meta: 'Greek Yogurt + Berries' }
    ];
    list.innerHTML = suggestions.map(meal => `
        <div class="list-item">
            <span class="item-name">${meal.name}</span>
            <span class="item-meta">${meal.meta}</span>
        </div>
    `).join('');
}
function resetApp() {
    document.getElementById('dashboard').classList.remove('active');
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('profileForm').reset();
    document.getElementById('hero').style.display = 'flex';
}
