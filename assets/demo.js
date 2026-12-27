// The small demo on the start page: each tap logs a glass and the plant grows.
const goal = 2000, glass = 250;
let total = 1250;
const demo = document.getElementById('demo'), button = document.getElementById('water');

function show() {
  const left = (goal - total) / glass;
  document.getElementById('total').textContent = total.toLocaleString('en-US');
  demo.querySelectorAll('.pills i').forEach((pill, i) => pill.classList.toggle('on', i < total / glass));
  demo.querySelector('.grow').style.transform = `scale(${0.65 + 0.35 * total / goal})`;
  demo.classList.toggle('full', left === 0);
  button.textContent = left ? 'Water it, 250 ml' : 'Start a new day';
  return left;
}

button.addEventListener('click', () => {
  total = total === goal ? 0 : total + glass;
  const left = show();
  document.getElementById('says').textContent = !left ? 'Goal reached. Your plant is in bloom.'
    : left === 1 ? 'One more glass to today\u2019s goal.' : `${left} more glasses to today\u2019s goal.`;
});
show();
