import React, { useEffect } from "react";
import { Button } from "@mui/material";
import cookies from "browser-cookies";
import { useSelector } from "react-redux";
import { fetchAccessToken } from "@config/msal-auth";
import { COUNTRY_CODES } from "@config/app-config";
const intakeForm = () => {
  const eraseCookies = () => {
    // cookies.erase("memberId", { domain: ".equinox.com" });
    // cookies.erase("TrainerDetails", { domain: ".equinox.com" });
    // cookies.erase("Application", { domain: ".equinox.com" });
    // cookies.erase("mosoId", { domain: ".equinox.com" });
    cookies.erase("memberId");
    cookies.erase("TrainerDetails");
    cookies.erase("Application");
    cookies.erase("mosoId");
  };
  useEffect(() => {
    eraseCookies();
  });
  const detailsData = useSelector((state) => state.clientDetails?.data?.data);
  const navigations = useSelector((state) => state.navigationMenus);
  const trainerDetails = { trainerId: navigations?.data?.id };
  const mosoIdEncrypted = btoa(detailsData.externalId);
  const countryCode = COUNTRY_CODES[detailsData.countryCode.toUpperCase()];
  const memberData = {
    memberEmail: detailsData?.email,
    memberName: `${detailsData?.firstName} ${detailsData?.lastName}`,
    memberId: detailsData.externalId,
    memberCountryCode: countryCode,
    userId: 290753
  };
  const openAssessmentApp = async () => {
    const token = await fetchAccessToken();
    const memberId = { userId: 290753 };
    const assessmentAppLink = "http://localhost:8082/overview";
    cookies.set("memberId", JSON.stringify(memberId));
    cookies.set("TrainerDetails", JSON.stringify(trainerDetails));
    cookies.set("Application", "SPA");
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
