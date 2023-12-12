import React, { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";
import cookies from "browser-cookies";
import { useSelector, useDispatch } from "react-redux";
import { fetchAccessToken } from "@config/msal-auth";
import { getIntakeFormStatus } from "@redux/slices/appointmentSlice";
import { COUNTRY_CODES, constants, Permission } from "@config/app-config";
import Backdrop from "@components/loader";
import greenTick from "@assets/images/svg/green-tick-icon.svg";
import exclaimationMark from "@assets/images/svg/exclaimation-icon-small.svg";
import refresh from "@assets/images/svg/refresh.svg";
import { decryptBase64ToJSONArray, getSelectedCountryCode } from "@utils/common";
import moment from "moment";
import { getDateFormatByCountry } from "@utils/date";
import { locales } from "@translations";
import { DATE_CONFIG } from "@config/app-config";

// import greenTickIcon from "@mui/icons-material/Print";
const intakeForm = () => {
  const [formDetails, setDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dateFormat = getDateFormatByCountry(getSelectedCountryCode()).format1;
  const eraseCookies = () => {
    cookies.erase("memberId", { domain: ".equinox.com" });
    cookies.erase("TrainerDetails", { domain: ".equinox.com" });
    cookies.erase("Application", { domain: ".equinox.com" });
    cookies.erase("mosoId", { domain: ".equinox.com" });
    // cookies.erase("memberId");
    // cookies.erase("TrainerDetails");
    // cookies.erase("Application");
    // cookies.erase("mosoId");
  };
  const getFormStatus = () => {
    setIsLoading(true);
    if (detailsData?.userId) {
      dispatch(getIntakeFormStatus(detailsData?.userId)).then((resp) => {
        setDetails(resp?.payload);
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    setIsLoading(true);
    if (detailsData?.userId) {
      dispatch(getIntakeFormStatus(detailsData?.userId)).then((resp) => {
        setDetails(resp?.payload);
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }
    eraseCookies();
  }, []);

  const selectedSpaLocation = decryptBase64ToJSONArray(localStorage.getItem(constants?.selectedSpaLocation));
  const hasPermissionViewIntakeForm = selectedSpaLocation?.roles.some((role) =>
    role?.accessDetails?.some((access) => access?.accessName === Permission?.ViewIntakeForm)
  );
  const detailsData = useSelector((state) => state?.clientDetails?.data?.data);
  const navigations = useSelector((state) => state?.navigationMenus);
  const trainerDetails = { trainerId: navigations?.data?.id };
  const mosoIdEncrypted = btoa(detailsData?.externalId);
  const countryCode = detailsData?.countryCode && COUNTRY_CODES[detailsData?.countryCode.toUpperCase()];
  const memberData = {
    memberEmail: detailsData?.email,
    memberName: `${detailsData?.firstName} ${detailsData?.lastName}`,
    memberId: detailsData?.externalId,
    memberCountryCode: countryCode,
    userId: detailsData?.userId
  };

  const openAssessmentApp = async () => {
    setIsLoading(true);
    const token = await fetchAccessToken();
    const assessmentAppLink = `${process.env.ASSESSMENT_APP}/overview`;
    const memberId = { userId: detailsData?.userId };
    // const assessmentAppLink = "http://localhost:8082/overview";
    // cookies.set("memberId", JSON.stringify(memberId));
    // cookies.set("TrainerDetails", JSON.stringify(trainerDetails));
    // cookies.set("Application", "SPA");
    // cookies.set("trainerapp-token", `${token}`);
    // cookies.set("mosoId", mosoIdEncrypted);
    // cookies.set(mosoIdEncrypted, JSON.stringify(memberData));
    cookies.set("memberId", JSON.stringify(memberId), {
      domain: ".equinox.com",
      secure: true
    });
    cookies.set("TrainerDetails", JSON.stringify(trainerDetails), {
      domain: ".equinox.com",
      secure: true
    });
    cookies.set("Application", "SPA", {
      domain: ".equinox.com",
      secure: true
    });
    cookies.set("trainerapp-token", `${token}`, {
      domain: ".equinox.com",
      secure: true
    });
    cookies.set("mosoId", mosoIdEncrypted, {
      domain: ".equinox.com",
      secure: true
    });
    cookies.set(mosoIdEncrypted, JSON.stringify(memberData), {
      domain: ".equinox.com",
      secure: true
    });
    setTimeout(() => {
      if (
        cookies.get("memberId") &&
        cookies.get("mosoId") &&
        cookies.get("TrainerDetails") &&
        cookies.get(mosoIdEncrypted) &&
        cookies.get("trainerapp-token")
      ) {
        setIsLoading(false);
        window.open(assessmentAppLink);
      }
    }, 1000);
  };
  return (
    <>
      {!isLoading && (
        <>
          {formDetails?.submittedDate && (
            <>
              <Typography sx={{ color: "#2C2E48", fontSize: "14px", fontWeight: "700", marginBottom: "18px" }}>
                <img src={greenTick} style={{ marginRight: "8px", marginBottom: "-3px" }} />
                {locales[language].INTAKE_FORM_SUBMITTED}
              </Typography>
              <Typography
                sx={{
                  color: "#84858F",
                  fontSize: "14px",
                  fontWeight: "600",
                  marginBottom: "24px"
                }}
              >
                {locales[language].SUBMITTED_ON}

                <span style={{ marginLeft: "12px", color: "#232429", fontSize: "14px", fontWeight: "600" }}>
                  {formDetails?.submittedDate && (
                    <>
                      {moment(formDetails?.submittedDate).format(dateFormat)}{" "}
                      {moment(formDetails?.submittedDate).format(DATE_CONFIG.TIME_FORMAT_AM_PM)}
                    </>
                  )}
                </span>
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
                {locales[language].SHOW_INTAKE_FORM}
              </Button>
              <Button onClick={getFormStatus}>
                <img src={refresh} style={{ marginRight: "8px", marginBottom: "-3px" }} />
              </Button>
            </>
          )}
          {!formDetails?.submittedDate && (
            <>
              <Typography sx={{ color: "#2C2E48", fontSize: "14px", fontWeight: "700", marginBottom: "24px" }}>
                <img src={exclaimationMark} style={{ marginRight: "8px", marginBottom: "-3px" }} /> Intake form not
                {locales[language].SUBMITTED}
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
                disabled={!hasPermissionViewIntakeForm}
              >
                {locales[language].FILL_INTAKE_FORM}
              </Button>
              <Button onClick={getFormStatus}>
                <img src={refresh} style={{ marginRight: "8px", marginBottom: "-3px" }} />
              </Button>
            </>
          )}
        </>
      )}
      {isLoading && <Backdrop open={isLoading} />}
    </>
  );
};

export default intakeForm;
