// import packages
import React, { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { triggerLogin } from "@config/msal-auth";
import { useMsal } from "@azure/msal-react";
import { fetchAccessToken } from "@config/msal-auth";
import { LOGIN_ERRORS } from "@config/app-config";
import { Grid, Button, Typography, Box, styled } from "@mui/material";
import { useParams } from "react-router-dom";
// import route paths
import { homePath } from "@routes/routePaths";

// import images
import dtLogo from "@assets/images/DT-Logo.png";
import outlookSiginIcon from "@assets/images/svg/outlook-signin-img.svg";
import BGIMG from "@assets/images/login-background.jpg";
import BGIMG2 from "@assets/images/login-overlay.png";

const StyledButton = styled(Button)(({ theme }) => ({
  color: "#000",
  transition:
    "background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
  border: "1px solid rgba(0, 0, 0, 0.5)",
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.08)",
    border: "1px solid #000"
  }
}));

const Login = () => {
  const { errId } = useParams();
  const { accounts } = useMsal();
  const location = useLocation();

  if (!!accounts.length > 0) {
    return <Navigate to={homePath} state={{ from: location }} replace />;
  }
  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchAccessToken();
      console.log(data);
    };
    fetchData()
      // make sure to catch any error
      .catch(console.error);
  });

  return (
    <Grid container sx={{ height: "100vh", background: "#fff" }}>
      <Grid
        item
        xs={6}
        justifyContent="center"
        alignItems="center"
        sx={{
          backgroundImage: `url(${BGIMG2})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          height: "inherit"
        }}
      >
        <Grid
          container
          sx={{ height: "inherit", width: "50%", margin: "0 auto" }}
          direction="column"
          justifyContent="center"
        >
          <img src={dtLogo} alt="brass-logo" width="265" height="64" />
          <Typography variant="subtiltle1" mt={3}>
            Please use your Equinox Outlook
            <br /> account to sign in.
          </Typography>
          <Box mt={6}>
            <StyledButton
              variant="outlined"
              size="large"
              varient="login"
              sx={{ p: (theme) => theme.spacing(2, 5) }}
              startIcon={<img src={outlookSiginIcon} alt="outlook-signi-icon" />}
              onClick={triggerLogin}
            >
              Sign in with Outlook
            </StyledButton>
            {errId && (
              <Typography variant="subtiltle1" mt={3} sx={{ color: (theme) => theme.palette.error.main }}>
                {LOGIN_ERRORS[errId]}
              </Typography>
            )}
          </Box>
        </Grid>
      </Grid>
      <Grid
        item
        xs={6}
        style={{ backgroundImage: `url(${BGIMG})`, backgroundRepeat: "no-repeat", backgroundSize: "cover" }}
      />
    </Grid>
  );
};

export default Login;
