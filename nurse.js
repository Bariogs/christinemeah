document.addEventListener('DOMContentLoaded', () => {
    // Get user data from local storage
    const data = JSON.parse(localStorage.getItem('currentUserData'));

    // Check for access rights
    if (!data || data.userType !== 'nurse') {
        alert("Access Denied or Session Expired. Please log in.");
        window.location.href = 'login.html';
        return;
    }

    // Populate the fields
    document.getElementById('displayName').textContent = data.name;
    document.getElementById('userType').textContent = data.userType.charAt(0).toUpperCase() + data.userType.slice(1);
    document.getElementById('fullName').textContent = data.name;
    document.getElementById('licenseNumber').textContent = data.licenseNumber || 'N/A';
    document.getElementById('email').textContent = data.email;
    document.getElementById('contact').textContent = data.contact;

    // Profile picture
    const profileElement = document.getElementById('profile');
    if (data.profileData) {
        profileElement.innerHTML = `<img src="${data.profileData}" alt="Profile" style="width:120px;height:120px;border-radius:50%;">`;
    } else {
        profileElement.textContent = data.profileFileName || 'No image uploaded';
    }
});

function logout() {
    localStorage.removeItem('currentUserData');
    window.location.href = 'login.html';
}











 document.addEventListener('DOMContentLoaded', function() {

        // --- Expanded Weather Data with Hourly Details ---
        // This simulates a more detailed API response.
        const fullForecastData = [
            { // Day 0
                icon: '🌦️', temp: '29°C', condition: 'Partly Cloudy', rain: '40%', wind: '9 km/h',
                hourly: [
                    { time: '1:00 PM', icon: '🌤️', temp: '29°C', condition: 'Partly Sunny' },
                    { time: '4:00 PM', icon: '🌦️', temp: '28°C', condition: 'Afternoon Showers' },
                    { time: '7:00 PM', icon: '☁️', temp: '27°C', condition: 'Cloudy Evening' },
                    { time: '10:00 PM', icon: '🌙', temp: '26°C', condition: 'Clear Night' }
                ]
            },
            { // Day 1
                icon: '⛈️', temp: '28°C', condition: 'Thunderstorms', rain: '75%', wind: '11 km/h',
                hourly: [
                    { time: '9:00 AM', icon: '☁️', temp: '27°C', condition: 'Overcast' },
                    { time: '12:00 PM', icon: '🌧️', temp: '28°C', condition: 'Heavy Rain' },
                    { time: '3:00 PM', icon: '⛈️', temp: '27°C', condition: 'Thunderstorm' },
                    { time: '6:00 PM', icon: '🌧️', temp: '26°C', condition: 'Lingering Showers' }
                ]
            },
            { // Day 2
                icon: '☁️', temp: '29°C', condition: 'Cloudy', rain: '55%', wind: '10 km/h',
                hourly: [
                    { time: '9:00 AM', icon: '☁️', temp: '27°C', condition: 'Cloudy' },
                    { time: '12:00 PM', icon: '☁️', temp: '29°C', condition: 'Overcast' },
                    { time: '3:00 PM', icon: '🌦️', temp: '28°C', condition: 'Light Drizzle' },
                    { time: '6:00 PM', icon: '☁️', temp: '27°C', condition: 'Cloudy' }
                ]
            },
            { // Day 3
                icon: '☀️', temp: '30°C', condition: 'Sunny', rain: '20%', wind: '8 km/h',
                hourly: [
                    { time: '9:00 AM', icon: '☀️', temp: '28°C', condition: 'Clear Skies' },
                    { time: '12:00 PM', icon: '☀️', temp: '30°C', condition: 'Sunny and Hot' },
                    { time: '3:00 PM', icon: '🌤️', temp: '30°C', condition: 'Mostly Sunny' },
                    { time: '6:00 PM', icon: '☀️', temp: '29°C', condition: 'Clear Evening' }
                ]
            },
            { // Day 4
                icon: '🌤️', temp: '30°C', condition: 'Mostly Sunny', rain: '25%', wind: '9 km/h',
                hourly: [
                    { time: '9:00 AM', icon: '🌤️', temp: '28°C', condition: 'Some Clouds' },
                    { time: '12:00 PM', icon: '☀️', temp: '30°C', condition: 'Sunny' },
                    { time: '3:00 PM', icon: '🌤️', temp: '30°C', condition: 'Partly Cloudy' },
                    { time: '6:00 PM', icon: '🌤️', temp: '29°C', condition: 'Few Clouds' }
                ]
            }
        ];

        const forecastGrid = document.querySelector('.forecast-grid');
        const modal = document.getElementById('hourly-modal');
        const modalTitle = document.getElementById('modal-title');
        const hourlyContent = document.getElementById('hourly-forecast-content');
        const closeModalButton = document.querySelector('.close-button');

        // --- Main Function to Update Weather Display ---
        function updateWeatherDisplay() {
            // Clear any existing content before refreshing
            forecastGrid.innerHTML = '';
            
            const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const today = new Date();

            fullForecastData.forEach((dayData, index) => {
                const futureDate = new Date(today);
                futureDate.setDate(today.getDate() + index);
                const dayName = daysOfWeek[futureDate.getDay()];

                const card = document.createElement('div');
                card.className = 'day-card';
                if (index === 0) {
                    card.classList.add('today');
                }
                
                card.style.animationDelay = `${index * 0.1}s`;

                card.innerHTML = `
                    <h3>${dayName}</h3>
                    <div class="weather-icon">${dayData.icon}</div>
                    <div class="temp">${dayData.temp}</div>
                    <div class="details">
                        <strong>Condition:</strong> ${dayData.condition}<br>
                        <strong>Rain:</strong> ${dayData.rain}<br>
                        <strong>Wind:</strong> ${dayData.wind}
                    </div>
                `;

                // Add click event listener to each card to show the modal
                card.addEventListener('click', () => {
                    showHourlyForecast(index, dayName);
                });

                forecastGrid.appendChild(card);
            });
        }

        // --- Function to Show Hourly Forecast Modal ---
        function showHourlyForecast(dayIndex, dayName) {
            const dayDetails = fullForecastData[dayIndex];
            modalTitle.textContent = `Hourly for ${dayName}`;
            
            // Clear previous hourly data
            hourlyContent.innerHTML = '';

            // Populate modal with new hourly data
            dayDetails.hourly.forEach(hour => {
                const item = document.createElement('div');
                item.className = 'hourly-item';
                item.innerHTML = `
                    <div class="time">${hour.time}</div>
                    <div class="icon">${hour.icon}</div>
                    <div class="details"><strong>${hour.temp}</strong> - ${hour.condition}</div>
                `;
                hourlyContent.appendChild(item);
            });

            modal.style.display = 'flex'; // Show the modal
        }

        // --- Event Listeners for Closing the Modal ---
        closeModalButton.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Close modal if user clicks on the background overlay
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });

        // --- Initial Load and Auto-Refresh ---
        updateWeatherDisplay(); // Initial call to display weather on page load

        // Set an interval to refresh the weather display every 60 seconds (60000 milliseconds)
        // In a real app, this would re-fetch data from an API.
        setInterval(updateWeatherDisplay, 60000);
    });