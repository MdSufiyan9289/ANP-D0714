function formatDate(dateString:any) {
  if(!dateString) return undefined;
  const date = new Date(dateString);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
function formatDateWithTime(dateString: any) {
  if (!dateString) return undefined;

  const date = new Date(dateString);

  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true, // set false if you want 24-hour format
  });
}

export default formatDate;
export{formatDateWithTime};
