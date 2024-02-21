// import packages
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import get from "lodash.get";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CircularProgress, Box } from "@mui/material";

// // import route paths
// import { homePath, gfClassCounts, cbcManageBooking } from "@routes/routePaths";

// // import constatns
// import { ERROR_MESSAGES } from "@utils/constants";
// import { COMMON, getMsalStaticTokens } from "@config/apiConfig";
// import { byPassMSAL } from "@redux/slices/permissions";

// // import redux actions
// import { showSnackBar } from "@redux/slices/global";

// import images
// import webadminLogo from "@assets/images/eq-webadmin-logo.png";
// import BGIMG from "@assets/images/login-background.png";

const MSALByPass = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  console.log("landed on MSALByPass page");
//   const user = searchParams.get("user");
//   const password = searchParams.get("pass");
//   const facilityId = searchParams.get("facilityId");
//   const redirectUrl = searchParams.get("redirectURL");

  // FOR CHECKING THE PAYLOAD ERRORS
//   const checkError = (payload) => {
//     if (get(payload, "messages") && get(payload, "messages")?.length) {
//       return dispatch(showSnackBar({ open: true, message: get(payload, "messages.0.friendlyMessage"), type: "error" }));
//     }
//     if (payload === undefined) {
//       return dispatch(showSnackBar({ open: true, message: ERROR_MESSAGES.SOMETHING_WENT_WRONG, type: "error" }));
//     }
//     return null;
//   };

  // FOR GETTING THE REDIRECT URL
//   const getPath = () => {
//     if (redirectUrl === "classcounts") {
//       return gfClassCounts;
//     }
//     if (redirectUrl === "standby") {
//       return cbcManageBooking;
//     }
//     return homePath;
//   };

//   useEffect(() => {
//     localStorage.clear("bypass");
//     localStorage.clear("facilityId");
//     localStorage.clear("clubAppUser");
//     localStorage.clear("clubAppPword");
//     if (user?.length && password?.length) {
//       setLoading(true);
//       const defaultOptions = {
//         headers: {
//           authorizationToken: getMsalStaticTokens(),
//           "Content-Type": "application/json"
//         }
//       };
//       dispatch(byPassMSAL({ url: COMMON?.msal_bypass(), configs: { ...defaultOptions } }))
//         .then(({ payload }) => {
//           setLoading(false);
//           if (payload && payload?.data && payload?.data?.access_token) {
//             localStorage.setItem("bypass", payload?.data?.access_token);
//             localStorage.setItem("facilityId", facilityId);
//             localStorage.setItem("clubAppUser", user);
//             localStorage.setItem("clubAppPword", password);
//             setSearchParams({});
//             return navigate(getPath());
//           }
//           return checkError(payload?.data);
//         })
//         .catch((response) => {
//           setLoading(false);
//           return checkError(response?.payload);
//         });
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#000",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover"
      }}
    >
      <Box
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column"
        }}
      >

        {loading && <CircularProgress size={32} sx={{ color: "#fff", mt: 3 }} />}
      </Box>
    </Box>
  );
};

export default MSALByPass;
