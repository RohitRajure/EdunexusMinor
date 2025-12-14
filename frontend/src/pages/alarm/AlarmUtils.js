export const formatTime = (date) => {
  let h = date.getHours();
  let m = date.getMinutes();
  let s = date.getSeconds();
  let session = "AM";

  if (h >= 12) session = "PM";
  if (h > 12) h = h - 12;
  if (h === 0) h = 12;

  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")} ${session}`;
};

export const playAlarmSound = () => {
  const audio = new Audio("/alarm.mp3");
  audio.play();
};
