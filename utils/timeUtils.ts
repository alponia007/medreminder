export function formatTime(date: Date): string {
  return date.toLocaleTimeString('de-DE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function isTimeForMedication(medicationTimes: string[], currentTime: Date): boolean {
  const currentTimeString = formatTime(currentTime);
  const currentHour = currentTime.getHours();
  const currentMinute = currentTime.getMinutes();

  return medicationTimes.some(time => {
    const [hour, minute] = time.split(':').map(Number);
    const medicationTime = new Date();
    medicationTime.setHours(hour, minute, 0, 0);
    
    const timeDiff = Math.abs(currentTime.getTime() - medicationTime.getTime());
    const minutesDiff = timeDiff / (1000 * 60);
    
    // Consider it time for medication if within 30 minutes of scheduled time
    return minutesDiff <= 30;
  });
}

export function parseTime(timeString: string): { hour: number; minute: number } | null {
  const match = timeString.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  
  const hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  
  return { hour, minute };
}

export function formatTimeForDisplay(timeString: string): string {
  const parsed = parseTime(timeString);
  if (!parsed) return timeString;
  
  const { hour, minute } = parsed;
  return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
}