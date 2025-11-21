const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

let currentDate = new Date();
let events = JSON.parse(localStorage.getItem('calendarEvents')) || [];

const calendarGrid = document.querySelector('.calendar-grid');
const monthYearLabel = document.getElementById('monthYear');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const jumpTodayBtn = document.getElementById('jumpToday');
const themeToggleBtn = document.getElementById('themeToggle');
const addEventBtn = document.getElementById('addEvent');
const eventDateInput = document.getElementById('eventDate');
const eventTitleInput = document.getElementById('eventTitle');
const eventDescInput = document.getElementById('eventDesc');
const eventList = document.getElementById('eventList');

function renderCalendar() {
  calendarGrid.innerHTML = '';
  monthYearLabel.textContent = monthNames[currentDate.getMonth()] + ' ' + currentDate.getFullYear();

  for (let i = 0; i < 7; i++) {
    let dayNameCell = document.createElement('div');
    dayNameCell.className = 'day-name';
    dayNameCell.textContent = dayNames[i];
    calendarGrid.appendChild(dayNameCell);
  }

  let firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  let lastDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    let emptyCell = document.createElement('div');
    emptyCell.className = 'day-cell';
    calendarGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= lastDate; day++) {
    let dayCell = document.createElement('div');
    dayCell.className = 'day-cell';
    dayCell.textContent = day;
    let isToday = (
      day === new Date().getDate() &&
      currentDate.getMonth() === new Date().getMonth() &&
      currentDate.getFullYear() === new Date().getFullYear()
    );
    if (isToday) dayCell.classList.add('today');
    let cellDateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
    let hasEvent = events.some(ev => ev.date === cellDateStr);
    if (hasEvent) dayCell.classList.add('event');
    dayCell.addEventListener('click', () => showDayEvents(cellDateStr));
    calendarGrid.appendChild(dayCell);
  }
}

function showDayEvents(dateStr) {
  let filtered = events.filter(ev => ev.date === dateStr);
  eventList.innerHTML = '';
  filtered.forEach(ev => {
    let li = document.createElement('li');
    li.innerHTML = `<strong>${ev.title}</strong> (${ev.date})<br><em>${ev.desc}</em>
      <button class="delete-event">&times;</button>`;
    li.querySelector('.delete-event').onclick = () => deleteEvent(ev);
    eventList.appendChild(li);
  });
  if (!filtered.length) eventList.innerHTML = '<li>No events for this date.</li>';
}

function saveEvents() {
  localStorage.setItem('calendarEvents', JSON.stringify(events));
}

function deleteEvent(evToRemove) {
  events = events.filter(ev => !(ev.date === evToRemove.date && ev.title === evToRemove.title));
  saveEvents();
  renderCalendar();
  showDayEvents(evToRemove.date);
}

addEventBtn.onclick = function() {
  if (!eventDateInput.value || !eventTitleInput.value) return alert('Date & Title required!');
  events.push({
    date: eventDateInput.value,
    title: eventTitleInput.value,
    desc: eventDescInput.value
  });
  saveEvents();
  renderCalendar();
  showDayEvents(eventDateInput.value);
  eventTitleInput.value = '';
  eventDescInput.value = '';
};

prevMonthBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

nextMonthBtn.onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

jumpTodayBtn.onclick = () => {
  currentDate = new Date();
  renderCalendar();
};


themeToggleBtn.onclick = function() {
  document.body.classList.toggle('dark');
  themeToggleBtn.textContent = document.body.classList.contains('dark') ? "☀️ Light Mode" : "🌙 Dark Mode";
};

window.onload = () => {
  renderCalendar();
  showDayEvents(`${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2,'0')}-${String(currentDate.getDate()).padStart(2,'0')}`);
  
  if (localStorage.getItem('calendarTheme') === 'dark') {
    document.body.classList.add('dark');
    themeToggleBtn.textContent = "☀️ Light Mode";
  }
};

document.body.classList.contains('dark') ?
  themeToggleBtn.textContent = "☀️ Light Mode" :
  themeToggleBtn.textContent = "🌙 Dark Mode";


document.body.addEventListener('classChange', () => {
  localStorage.setItem('calendarTheme', document.body.classList.contains('dark') ? 'dark' : 'light');
});
