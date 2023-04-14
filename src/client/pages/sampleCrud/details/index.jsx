import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Grid, Typography, Button } from "@mui/material";
import BodyHeader from "@components/layout/header/bodyHeader";
import { useSelector, useDispatch } from "react-redux";
import { getDetailsById } from "@redux/slices/sampleCRUDDetails";
import { getDateTime } from "@utils/date";
import { sampleCrudRoutes } from "@config/app-config";

const DetailPage = () => {
  const navigate = useNavigate();
  const { detailsId } = useParams();

  const data = useSelector((state) => state.sampleCrudDetails.detailsById.data);
  const dispatch = useDispatch();

  useEffect(() => {
    const detailsIdPlain = window.atob(detailsId);
    dispatch(getDetailsById(detailsIdPlain));
  }, []);

  function onBackClick() {
    navigate(sampleCrudRoutes.mainPage);
  }

  function alertFunction() {
    navigate(sampleCrudRoutes.root + detailsId);
  }

  return (
    <>
      <BodyHeader onBackClick={onBackClick} heading="Sample CRUD Details">
        <Button variant="contained" size="large" onClick={alertFunction}>
          Edit
        </Button>
      </BodyHeader>
      <br />

      <Grid sx={{ pl: 2, pt: 5 }} container spacing={4} mb={4}>
        <Grid sx={{ alignItems: "center" }} item xs={12} sm={6} md={4} lg={3}>
          <Typography name="prefix">Prefix</Typography>
          <Typography variant="h6">{data.prefix ? data.prefix : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="first_name">First Name</Typography>
          <Typography variant="h6">{data.first_name ? data.first_name : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="middle_name">Middle Name</Typography>
          <Typography variant="h6">{data.middle_name ? data.middle_name : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="last_name">Last Name</Typography>
          <Typography variant="h6">{data.last_name ? data.last_name : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="gender">Gender</Typography>
          <Typography variant="h6">{data.gender ? data.gender : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="dob">DOB</Typography>
          <Typography variant="h6">{data.dob ? getDateTime(new Date(data.dob)) : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="country_code">Country Code</Typography>
          <Typography variant="h6">{data.country_code ? data.country_code : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="phone">Phone Number</Typography>
          <Typography variant="h6">{data.phone ? data.phone : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="services">Services</Typography>
          <Typography variant="h6">{data.services ? data.services : "--"}</Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={3}>
          <Typography name="address">Address</Typography>
          <Typography sx={{ wordBreak: "break-word" }} variant="h6">
            {data.address ? data.address : "--"}
          </Typography>
        </Grid>
      </Grid>
    </>
  );
};

export default DetailPage;
