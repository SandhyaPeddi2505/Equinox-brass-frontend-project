import React, { useEffect } from "react";
import { Box, Button, Paper, Tab, Tabs, Typography } from "@mui/material";
import cookies from "browser-cookies";
import { useSelector } from "react-redux";
import { fetchAccessToken } from "@config/msal-auth";
import { COUNTRY_CODES } from "@config/app-config";
// import greenTickIcon from "@mui/icons-material/Print";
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
  // const countryCode = detailsData.countryCode && COUNTRY_CODES[detailsData.countryCode.toUpperCase()];
  const memberData = {
    memberEmail: detailsData?.email,
    memberName: `${detailsData?.firstName} ${detailsData?.lastName}`,
    memberId: detailsData.externalId,
    memberCountryCode: 1,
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
      <>
        <Typography sx={{ color: "#2C2E48", fontSize: "14px", fontWeight: "700", marginBottom: "18px" }}>
          {/* <img src={greenTickIcon} style={{ marginRight: "8px", marginBottom: "-3px" }} /> Intake form submitted */}
          successfully!
        </Typography>
        <Typography
          sx={{
            color: "#84858F",

            fontSize: "14px",

            fontWeight: "600",

            marginBottom: "24px"
          }}
        >
          Submitted on
          <span style={{ marginLeft: "12px", color: "#232429", fontSize: "14px", fontWeight: "600" }}>5/04/2023</span>
        </Typography>
        <Button
          onClick={openAssessmentApp}
          sx={{
            padding: "12px 26px",

            color: "#8C71DF",

            fontSize: "14px",

            fontWeight: "500",

            border: "1px #8C71DF solid",

            borderRadius: "4px",

            textTransform: "capitalize"
          }}
        >
          Show intake form
        </Button>
        Collapse
      </>
    </>
  );
};

export default intakeForm;
