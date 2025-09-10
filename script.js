// List of days for display
const daysList = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

let userTimezone = null;
let timezoneOffset = 0;

function updateClock() {
    // Get current time in user's detected timezone or local timezone
    const now = new Date();
    let displayTime;
    
    if (userTimezone) {
        // Use the detected timezone
        displayTime = new Date(now.toLocaleString("en-US", {timeZone: userTimezone}));
    } else {
        // Fallback to local time
        displayTime = now;
    }
    
    let hours = displayTime.getHours();
    let minutes = displayTime.getMinutes();
    let seconds = displayTime.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12

    // Format with leading zeros
    const hStr = String(hours).padStart(2, '0');
    const mStr = String(minutes).padStart(2, '0');
    const sStr = String(seconds).padStart(2, '0');

    document.getElementById('clock').textContent = `${hStr} ${mStr} ${sStr}`;
    document.getElementById('ampm').textContent = ampm;

    // Date
    const day = String(displayTime.getDate()).padStart(2, '0');
    const month = String(displayTime.getMonth() + 1).padStart(2, '0');
    const year = displayTime.getFullYear();
    document.getElementById('date').textContent = `${day}/${month}/${year}`;

    // Days
    const today = displayTime.getDay(); // 0 = Sunday, 6 = Saturday
    let daysHtml = "";
    for (let i = 0; i < daysList.length; i++) {
        const active = (i === today ? 'active' : '');
        daysHtml += `<span class="${active}">${daysList[i]}</span> `;
    }
    document.getElementById('days').innerHTML = daysHtml.trim();
}

// Get timezone/location info using WorldTimeAPI
fetch('https://worldtimeapi.org/api/ip')
    .then(res => res.json())
    .then(data => {
        userTimezone = data.timezone;
        console.log(`Detected timezone: ${userTimezone}`);
        console.log(`Location: ${data.timezone.replace('_', ' ')}`);
        document.getElementById('timezone').textContent = `${data.timezone.replace('_', ' ')}`;
        updateClock(); // Update immediately with correct timezone
    })
    .catch(error => {
        console.log('Could not fetch timezone info, using local time:', error);
        document.getElementById('timezone').textContent = 'Local Time';
        updateClock(); // Fallback to local time
    });

// Initial call and update every second
updateClock();
setInterval(updateClock, 1000);
