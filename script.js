const addTimerBtn = document.getElementById('addTimerBtn');
const titleInput = document.getElementById('titleInput');
const datetimeInput = document.getElementById('datetimeInput');
const timersContainer = document.getElementById('timersContainer');
const alertSound = document.getElementById('alertSound');

let timers = [];

addTimerBtn.addEventListener('click', () => {
  const title = titleInput.value.trim() || 'Untitled Event';
  const datetime = datetimeInput.value;
  if (!datetime) return alert('Please select a valid date and time.');

  const targetTime = new Date(datetime).getTime();
  if (targetTime <= Date.now()) return alert('Please choose a future date.');

  const timer = { id: Date.now(), title, targetTime };
  timers.push(timer);
  renderTimers();

  titleInput.value = '';
  datetimeInput.value = '';
});

// Function to render all timers
function renderTimers() {
  timersContainer.innerHTML = '';
  timers.forEach(timer => {
    const card = document.createElement('div');
    card.classList.add('timer-card');
    card.innerHTML = `
      <h2>${timer.title}</h2>
      <div class="timer-display">
        <div><span id="days-${timer.id}">0</span>Days</div>
        <div><span id="hours-${timer.id}">0</span>Hours</div>
        <div><span id="minutes-${timer.id}">0</span>Minutes</div>
        <div><span id="seconds-${timer.id}">0</span>Seconds</div>
      </div>
      <button class="delete-btn" onclick="deleteTimer(${timer.id})">Delete</button>
    `;
    timersContainer.appendChild(card);

    // Start countdown
    startCountdown(timer);
  });
}

// Countdown logic
function startCountdown(timer) {
  const interval = setInterval(() => {
    const now = new Date().getTime();
    const distance = timer.targetTime - now;

    if (distance <= 0) {
      document.getElementById(`days-${timer.id}`).textContent = 0;
      document.getElementById(`hours-${timer.id}`).textContent = 0;
      document.getElementById(`minutes-${timer.id}`).textContent = 0;
      document.getElementById(`seconds-${timer.id}`).textContent = 0;
      clearInterval(interval);
      alertSound.play();
      alert(`Time's up for "${timer.title}"!`);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000*60*60));
    const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((distance % (1000*60)) / 1000);

    document.getElementById(`days-${timer.id}`).textContent = days;
    document.getElementById(`hours-${timer.id}`).textContent = hours;
    document.getElementById(`minutes-${timer.id}`).textContent = minutes;
    document.getElementById(`seconds-${timer.id}`).textContent = seconds;
  }, 1000);
}

// Delete timer
function deleteTimer(id) {
  timers = timers.filter(t => t.id !== id);
  renderTimers();
}
