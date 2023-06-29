import React from "react";
import CalendarStyles from "../../calendarStyleConstants";
import { Box, Chip, Paper, Tab, Typography, Tabs, Grid, Divider } from "@mui/material";
import { locales } from "@translations";
import { useSelector } from "react-redux";

export default function ServiceDetails({ services }) {

    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;
    return (
        <>
            {services?.map((service, key) => {
                return (
                    <>
                        <Grid key={key} container spacing={2} sx={{ marginBottom: "32px" }}>
                            <Grid item lg={4} md={4}>
                                <Box sx={{ marginTop: "16px" }}>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                                        {locales[language].ADD_ONS}
                                    </Typography>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                                        {service?.serviceName}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item lg={4} md={4}>
                                <Box sx={{ marginTop: "16px" }}>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                                        {locales[language].TOTAL_DURATION}
                                    </Typography>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                                        {service?.totalDuration}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item lg={4} md={4}>
                                <Box sx={{ marginTop: "16px" }}>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                                        {locales[language].ADD_ONS} {locales[language].ADD_ON_DURATION}
                                    </Typography>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                                        {service?.addOnDuration}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item lg={4} md={4}>
                                <Box sx={{ marginTop: "16px" }}>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                                        Practitioner
                                    </Typography>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                                        Alley
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item lg={4} md={4}>
                                <Box sx={{ marginTop: "14px" }}>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                                        Service Location
                                    </Typography>
                                    <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                                        Princeton
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item lg={4} md={4}>
                                <Box sx={{ marginTop: "14px" }}>
                                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                                        <Typography variant="subtitle2" sx={CalendarStyles().profileDataLabel}>
                                            Date & Time
                                        </Typography>
                                        {/* <img src={EditAction} /> */}
                                    </Box>

                                    <Typography variant="subtitle2" sx={CalendarStyles().profileData}>
                                        Monday, 06/12/2023
                                        <br />
                                        8:00 AM - 8:50 AM
                                    </Typography>
                                </Box>
                            </Grid>
                        </Grid>
                    </>
                )
            })}
        </>
    )
}
