import { Box, Grid, Button, Dialog, DialogContentText, DialogTitle, Divider, Paper, Radio, RadioGroup, Typography, DialogContent, FormLabel, FormControlLabel } from "@mui/material";
import React from "react";

import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import successIcon from "@assets/images/svg/success-tick-icon.svg";
import { DATE_CONFIG, TIME_FORMAT } from "@config/app-config";
import moment from "moment";

const DeleteSuccess = ({ deletePopupSuccessOpen, closeDeleteSuccessDialog, deleteNoteTypeId }) => {
    console.log('deleteNoteTypeId',deleteNoteTypeId);
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;

    return (
        <>
            <Dialog open={deletePopupSuccessOpen} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
                        <img src={successIcon} height="70" style={{ marginTop: "20px" }} />
                        <Typography
                            variant="h6"
                            sx={{
                                marginBottom: "16px", marginTop: " 20px", fontWeight: "600",

                                fontSize: "19px",

                                color: "#232429"
                            }}
                        >
                            {"Success"}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{
                                marginBottom: "16px", marginTop: " 20px", fontWeight: "600",

                                fontSize: "14px",

                                color: "#84858F"
                            }}
                        >
                            {`Your ${deleteNoteTypeId == 1 ? 'Soap' : 'General'} Note had been deleted successfully !`}
                        </Typography>
                        <Button
                            onClick={closeDeleteSuccessDialog}
                            sx={{
                                width: "150px",
                                bgcolor: (theme) => theme.palette.button.main,
                                color: (theme) => theme.palette.button.contrastText,
                                textTransform: "capitalize",
                                "&:hover": {
                                    bgcolor: (theme) => theme.palette.button.main
                                }
                            }}
                        >
                            {"Okay"}
                        </Button>
                    </DialogContentText>
                </DialogContent>
            </Dialog>
        </>
    )
}

export default DeleteSuccess