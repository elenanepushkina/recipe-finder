export const categories = [
  { id: 'vegetables', name: 'Овощи' },
  { id: 'dairy', name: 'Молочка' },
];

export const ingredients = [
  { id: 'potato', name: 'Картофель', emoji: '🥔', category: 'vegetables' },
  { id: 'carrot', name: 'Морковь', emoji: '🥕', category: 'vegetables' },
  { id: 'onion', name: 'Лук', emoji: '🧅', category: 'vegetables' },
  { id: 'eggs', name: 'Яйца', emoji: '🥚', category: 'dairy' },
  { id: 'cheese', name: 'Сыр', emoji: '🧀', category: 'dairy' },
  { id: 'milk', name: 'Молоко', emoji: '🥛', category: 'dairy' },
];

export const recipes = [
  {
    id: 1,
    title: 'Омлет с сыром',
    meal: 'breakfast',
    time: 10,
    image: 'https://placehold.co/600x400/f5efe4/7c8d67?text=Омлет',
    ingredientIds: ['eggs', 'cheese', 'milk'],
    ingredientsText: ['Яйца — 3 шт.', 'Сыр — 50 г', 'Молоко — 50 мл'],
    steps: [
      'Взбейте яйца с молоком и солью.',
      'Жарьте 5 минут, посыпьте сыром и держите ещё 2 минуты.',
    ],
  },
  {
    id: 2,
    title: 'Овощной суп',
    meal: 'lunch',
    time: 20,
    image: 'https://placehold.co/600x400/f5efe4/7c8d67?text=Суп',
    ingredientIds: ['potato', 'carrot', 'onion'],
    ingredientsText: ['Картофель — 300 г', 'Морковь — 1 шт.', 'Лук — 1 шт.'],
    steps: [
      'Нарежьте овощи кубиками.',
      'Залейте водой и варите 20 минут до мягкости.',
    ],
  },
];

export const mealNames = {
  breakfast: 'Завтрак',
  lunch: 'Обед',
  dinner: 'Ужин',
};
