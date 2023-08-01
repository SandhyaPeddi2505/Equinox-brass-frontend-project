import { first as _first } from "lodash";
import { TIMESLOT_DATE } from "./breakTimingsIntoSlots";

export const customFilterForPractitioners = (practitioners, isSelectedAny) => {
  const practitionersWithTimeslotsCount = [];
  Object.keys(practitioners).forEach((eachMember) => {
    practitionersWithTimeslotsCount.push({
      name: eachMember,
      timeSlots: practitioners[eachMember],
      timeslotsCount: practitioners[eachMember].length,
      startTime: _first(practitioners[eachMember])?.startTime
    });
  });
  if (isSelectedAny || Object.keys(practitioners)?.length > 1) {
    const isAllPractitionersTimeslotCountEqual = practitionersWithTimeslotsCount.every(
      (practitioner, index, arr) => practitioner.timeslotCount === arr[0].timeslotCount
    );
    const isAllPractitionersStartTimeEqual = practitionersWithTimeslotsCount.every(
      (practitioner, index, arr) => practitioner.startTime === arr[0].startTime
    );
    console.log(isAllPractitionersTimeslotCountEqual, isAllPractitionersStartTimeEqual);
    if (!isAllPractitionersTimeslotCountEqual) {
      return practitionersWithTimeslotsCount.sort((a, b) => a.timeslotsCount - b.timeslotsCount);
    } else if (isAllPractitionersStartTimeEqual) {
      practitionersWithTimeslotsCount.sort((a, b) => {
        if (!a.startTime) return 1;
        if (!b.startTime) return -1;
        const timeA = new Date(`${TIMESLOT_DATE}T${a.startTime}`);
        const timeB = new Date(`${TIMESLOT_DATE}T${b.startTime}`);
        return timeA - timeB;
      });
    } else {
      practitionersWithTimeslotsCount.sort((a, b) => a.name.localeCompare(b.name));
    }
  }
  return practitionersWithTimeslotsCount;
};
