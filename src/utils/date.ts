import moment from "moment";

export const formatDate = (date: Date, format = "YYYY-MM-DD") => {
  return moment(date).format(format);
};

export const formatTime = (startTime: any, endTime: any) => {
  const formattedStartTime = moment(startTime, "HH:mm").format("h:mm A");
  const formattedEndTime = moment(endTime, "HH:mm").format("h:mm A");
  return `${formattedStartTime} - ${formattedEndTime}`;
};

export const convertHoursToMinutes = (hours: number): string => {
  const totalMinutes = hours * 60;
  const h = Math.floor(hours);
  const m = Math.round(totalMinutes % 60);
  return `${h} hrs  ${m} min`;
};

export const getMonthName = (date: string): string => {
  return moment(date).format("MMM YYYY");
};

export const getMonthDay = (date: string): string => {
  return moment(date).format("MMM D");
};


export const getYearMonthDay = (date:string | Date)=>{
  const momentDate = moment.utc(date)

  return {
    year: momentDate.year(),
    month: momentDate.month() + 1,
    day: momentDate.date()
  }

}