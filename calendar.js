document.addEventListener('DOMContentLoaded', () => {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');

    const timeSlotsWrapper = document.getElementById('timeSlotsWrapper');
    const timeSlotsContainer = document.getElementById('timeSlots');
    const selectedDateDisplay = document.getElementById('selectedDateDisplay');

    const bookingForm = document.getElementById('bookingForm');

    let currentDate = new Date();
    let selectedDate = null;
    let selectedTime = null;

    // Mock Booked Dates
    const bookedDates = [5, 12, 15, 20, 25];

    function renderCalendar(date) {
        calendarGrid.innerHTML = '';
        const year = date.getFullYear();
        const month = date.getMonth();

        const monthNames = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
        currentMonthElement.textContent = `${monthNames[month]} ${year}`;

        const daysOfWeek = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
        daysOfWeek.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.classList.add('calendar-day-header');
            dayHeader.textContent = day;
            calendarGrid.appendChild(dayHeader);
        });

        const firstDay = new Date(year, month, 1).getDay() || 7;
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        for (let i = 1; i < firstDay; i++) {
            const emptySlot = document.createElement('div');
            calendarGrid.appendChild(emptySlot);
        }

        for (let i = 1; i <= daysInMonth; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day');
            dayElement.textContent = i;

            if (bookedDates.includes(i)) {
                dayElement.classList.add('booked');
            } else {
                dayElement.classList.add('available');
                // Re-apply selection if re-rendering same month
                if (selectedDate &&
                    selectedDate.getDate() === i &&
                    selectedDate.getMonth() === month &&
                    selectedDate.getFullYear() === year) {
                    dayElement.classList.add('selected');
                }

                dayElement.addEventListener('click', () => selectDate(i, month, year, dayElement));
            }

            calendarGrid.appendChild(dayElement);
        }
    }

    function selectDate(day, month, year, element) {
        document.querySelectorAll('.calendar-day.selected').forEach(el => el.classList.remove('selected'));
        element.classList.add('selected');

        selectedDate = new Date(year, month, day);
        selectedDateDisplay.textContent = selectedDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

        // Show time slots
        timeSlotsWrapper.style.display = 'block';
        renderTimeSlots();

        // Reset time selection
        selectedTime = null;
    }

    function renderTimeSlots() {
        timeSlotsContainer.innerHTML = '';
        const times = ["10:00", "12:00", "14:00", "16:00", "18:00"];

        times.forEach(time => {
            const timeBtn = document.createElement('button');
            timeBtn.classList.add('time-slot');
            timeBtn.textContent = time;

            if (selectedTime === time) {
                timeBtn.classList.add('selected');
            }

            timeBtn.addEventListener('click', () => {
                document.querySelectorAll('.time-slot.selected').forEach(el => el.classList.remove('selected'));
                timeBtn.classList.add('selected');
                selectedTime = time;
            });
            timeSlotsContainer.appendChild(timeBtn);
        });
    }

    // Form Submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (!selectedDate) {
                alert('Пожалуйста, выберите дату в календаре!');
                return;
            }

            if (!selectedTime) {
                alert('Пожалуйста, выберите время!');
                return;
            }

            const clientName = document.getElementById('clientName').value;
            const clientPhone = document.getElementById('clientPhone').value;
            const clientEmail = document.getElementById('clientEmail').value;
            const clientTelegram = document.getElementById('clientTelegram').value;

            alert(`Спасибо, ${clientName}! Вы записаны на ${selectedDate.toLocaleDateString('ru-RU')} в ${selectedTime}. Мы свяжемся с вами по телефону ${clientPhone}.`);

            // Optional: Redirect or reset
            window.location.href = 'index.html';
        });
    }

    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar(currentDate);
        });
    }

    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar(currentDate);
        });
    }

    // Initial Render
    renderCalendar(currentDate);
});
