import React from "react";
import { Button } from "@mui/material";
import cookies from "browser-cookies";
import { useSelector } from "react-redux";
import { fetchAccessToken } from "@config/msal-auth";
const intakeForm = () => {
  const trainerDetails = { trainerId: "8e68dac8-2ed6-4ce4-917a-41cea45cfbaf" };
  const detailsData = useSelector((state) => state.clientDetails?.data?.data);
  const mosoIdEncrypted = btoa(detailsData.externalId);
  const memberData = {
    memberEmail: detailsData?.email,
    memberName: `${detailsData?.firstName} ${detailsData?.lastName}`,
    memberId: detailsData.externalId,
    memberCountryCode: 1,
    userId: 290753
  };
  console.log(mosoIdEncrypted);
  console.log(detailsData);
  const openAssessmentApp = async () => {
    const token = await fetchAccessToken();
    const memberId = { userId: 290753 };
    const assessmentAppLink = "http://localhost:8082/overview";
    cookies.set("memberId", JSON.stringify(memberId));
    cookies.set("TrainerDetails", JSON.stringify(trainerDetails));
    cookies.set("Application", "PT");
    cookies.set("trainerapp-token", `${token}`);
    cookies.set("mosoId", mosoIdEncrypted);
    cookies.set(mosoIdEncrypted, JSON.stringify(memberData));
    window.open(assessmentAppLink);
  };
  return (
    <>
      <div>intakeForm</div>
      <Button onClick={openAssessmentApp}>Go to intake form</Button>
    </>
  );
};

export default intakeForm;
