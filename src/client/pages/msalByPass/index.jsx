// import packages
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CircularProgress, Box } from "@mui/material";
import { showSnackBar } from "@redux/slices/global";
import { byPassMSAL } from "@redux/slices/permissions";
import { locales } from "@translations";
import { API_RESPONSE_TYPE } from "@config/app-config";
import { getUserRoles } from "@redux/slices/usersRoles.slice.js";
import { isEmpty, first as _first, get as _get } from "lodash";
import { fetchNavigationMenu, getUserDataMSALBypass } from "@redux/slices/navigationMenuSlice";
import { encryptJSONArrayToBase64, decryptBase64ToJSONArray } from "@utils/common.js";
import dtLogo from "@assets/images/equinoxlogo.svg";

// // import route paths
import { homePath } from "@routes/routePaths";

const MSALByPass = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const username = searchParams.get("username");
  const [userLocationRoles, setUserLocationRoles] = useState([]);

  // FOR CHECKING THE PAYLOAD ERRORS
  const checkError = (payload) => {
    localStorage.clear();
    setLoading(false);
    if (_get(payload, "messages") && _get(payload, "messages")?.length) {
      return dispatch(showSnackBar({ open: true, message: _get(payload, "messages.0.friendlyMessage"), type: "error" }));
    }
    if (payload === undefined) {
      return dispatch(showSnackBar({ open: true, message: locales[language].SOMETHING_WENT_WRONG, type: "error" }));
    }
    return null;
  };

  // FOR GETTING THE REDIRECT URL
  const getPath = () => {
    return homePath;
  };
  const getUserDetails = async (token) => {
    localStorage.removeItem("bypassUser");
   const userDetails =  await dispatch(getUserDataMSALBypass({token, username}))
        .then(({ payload }) => {
          if(payload && payload.status === 200 || payload.status === 201) {
            return payload;
          } else
          if(payload && payload?.response?.status !== 200 && payload?.response?.status !== 201) {
            return checkError(payload?.response?.data);
          }
        })
        .catch((response) => {
          return checkError(response?.response?.data);
        });
      return userDetails.data;
  }

  const getAccessTokn = async () => {
    localStorage.removeItem("bypass");
    if (username) {
      const access_token = await dispatch(byPassMSAL())
        .then(({ payload }) => {
          if (payload && payload?.data && payload?.data?.access_token) {
            return payload?.data?.access_token;
          }
        })
        .catch((response) => {
          return checkError(response?.payload);
        });
        return access_token;
    }
  }

  let selectedSpaLocaion;
  let userLocations = [];
  const setSPALocation = async () => {
    if (!isEmpty(localStorage.getItem("userLocationRoles"))) {
      userLocations = decryptBase64ToJSONArray(localStorage.getItem("userLocationRoles"));
      selectedSpaLocaion = await userLocations?.filter((data) => {
        return data.isDefault;
      });
    } else {
      selectedSpaLocaion = await userLocationRoles?.filter((data) => {
        return data.isDefault;
      });
    }
    if (selectedSpaLocaion?.length > 0) {
      localStorage.setItem("selectedSpaLocation", encryptJSONArrayToBase64(Object.assign({}, ...selectedSpaLocaion)));
    } else {
      selectedSpaLocaion = _first(userLocations);
      localStorage.setItem("selectedSpaLocation", encryptJSONArrayToBase64(selectedSpaLocaion));
    }
  };

  const getUserRolesDetails = async (userDetails) => {
    const bypassUser = userDetails;
      const locationMenuDataPass = await dispatch(getUserRoles(bypassUser?.mail.toLowerCase()))
          .unwrap()
          .then((resp) => {
            setUserLocationRoles(resp?.locationRoles);
            localStorage.setItem("userLocationRoles", encryptJSONArrayToBase64(resp?.locationRoles));
            setSPALocation(resp?.locationRoles);
              const bypassUserMail = bypassUser?.mail.toLowerCase(); 
              const selectedSpalocationId = _get(selectedSpaLocaion, "[0].locationId");
              const LocationMenuDataPass = {
                selectedSpaLocation: selectedSpalocationId || false,
                mail: bypassUserMail
              };
              return LocationMenuDataPass
          })
          .catch((err) => {
            dispatch(
              showSnackBar({
                open: true,
                message: err.message,
                type: "error"
              })
            );
          });
          return locationMenuDataPass;
  }

  const getNavigationMenus = async (LocationMenuDataPass) => {
    dispatch(fetchNavigationMenu(LocationMenuDataPass)).then((resp) => {
      navigate(getPath());
      if (
        (resp?.payload && resp?.payload?.menu?.length === 0) ||
        (resp && resp.type === API_RESPONSE_TYPE.NAVIGATIONS_REJECTED) ||
        (resp && resp.type === API_RESPONSE_TYPE.NAVIGATIONS_PENDING)
      ) {
        dispatch(  
          showSnackBar({ open: true, message: locales[language].NAVIGATIONS_NOT_FOUND, type: "warning" })
        );
        localStorage.clear();
      }
    });
  }
  useEffect(() => {
    async function fetchData() {
    setLoading(true);
    const access_token = await getAccessTokn();
    if (!access_token) {
      setLoading(false);
      localStorage.clear();
      dispatch(  
        showSnackBar({ open: true, message: locales[language].FAILED_TO_GET_ACCESS_TOKEN, type: "warning" })
      );
      return;
    }
    localStorage.setItem("bypass", access_token);
    const userDetails = await getUserDetails(access_token);
    if(!userDetails) {
      localStorage.clear();
      return;
    }
    let updatedBypassUser = {
      ...userDetails, // Copying properties from bypassUser
      name: username // Adding the "username" key with the value of the "mail" key
    };
    localStorage.setItem("bypassUser", JSON.stringify(updatedBypassUser));
    const userRoles = await getUserRolesDetails(updatedBypassUser);
    if(!userRoles) {
      localStorage.clear();
      return;
    }
    await getNavigationMenus(userRoles);
    setLoading(false);
    };
    fetchData();
    
  }, []);

  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#fff",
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
        {loading && <CircularProgress size={32} sx={{ color: "#000", marginBottom: "40px" }} />}
        <img src={dtLogo} alt="brass-logo" width="265" height="64" sx={{ color: "#000"}} />
        Please wait while we loggin you in...
      </Box>
    </Box>
  );
};

export default MSALByPass;
