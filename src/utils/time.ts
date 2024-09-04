import moment from "moment";

export function convertTimeToAmPm(time: string): string {
  const parsedTime = moment(time, "HH:mm", true);

  if (!parsedTime.isValid()) {
    throw new Error("Invalid time format. Please use HH:mm format.");
  }

  return parsedTime.format("hh:mm A");
}
