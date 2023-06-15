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

const DeleteSuccess = ({ deletePopupSuccessOpen, closeDeleteSuccessDialog, deleteNoteTypeId, action }) => {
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
                            sx={ClientStyles().DeleteSuccesOkayNote}
                        >
                            {locales[language].SUCCESS}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={ClientStyles().DeleteSuccesNote}
                        >
                            {`Your ${deleteNoteTypeId == 1 ? 'Soap' : 'General'} ${locales[language].NOTES_DELETE} deleted successfully!`}
                        </Typography>
                        <Button
                            onClick={closeDeleteSuccessDialog}
                            sx={ClientStyles().deleteOkayBtn}
                        >
                            {locales[language].OKAY}
                        </Button>
                    </DialogContentText>
                </DialogContent>
            </Dialog>
        </>
    )
}

export default DeleteSuccess