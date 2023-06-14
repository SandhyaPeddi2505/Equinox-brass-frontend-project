import { Box, Grid, Button, Dialog, DialogContentText, DialogTitle, Divider, Paper, Radio, RadioGroup, Typography, DialogContent, FormLabel, FormControlLabel } from "@mui/material";
import React from "react";

import ClientStyles from "../ClientStyleConstants";
import { Close } from "@mui/icons-material";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { Controller, useForm } from "react-hook-form";
import exclaimationIcon from "@assets/images/svg/exclaimation-icon.svg";
import { DATE_CONFIG,TIME_FORMAT } from "@config/app-config";
import moment from "moment";

const DeleteNote = ({ deletePopupOpen, selectedList,closeDeleteDialog,onDeleteDialogYesClick }) => {
    const globalReducer = useSelector((state) => state.globalReducer);
    const { language } = globalReducer;
    const handleDelete = (data) => {
    };
    return (
        <>
            <Dialog open={deletePopupOpen} maxWidth="sm" fullWidth sx={{ padding: "20px" }}>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description" sx={{ textAlign: "center" }}>
                        <img src={exclaimationIcon} height="70" style={{ marginTop: "20px" }} />
                        <Typography
                            variant="h6"
                            sx={{ marginBottom: "16px", fontWeight: "500", marginTop: " 20px", color: "#242424" }}
                        >
                            {locales[language].ARE_YOU_SURE}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{ marginBottom: "16px", fontWeight: "200", marginTop: " 20px", color: "#242424" }}
                        >
                            {`You want to delete your ${selectedList?.type == 1 ? 'Soap' : 'General'} note`}
                        </Typography>
                        <Typography variant="subtitle1" sx={{ marginBottom: "42px" }}>
                            Name:
                            <Typography variant="subtitle1" sx={{ fontWeight: "bold", display: "inline-block", marginLeft: "5px" }}>
                                {selectedList?.note}
                            </Typography>
                        </Typography>
                        <Typography variant="subtitle1" sx={{ marginBottom: "42px" }}>
                            Date:
                            <Typography variant="subtitle1" sx={{ fontWeight: "bold", display: "inline-block", marginLeft: "5px" }}>
                                {moment(selectedList?.createdOn).format(DATE_CONFIG.DATE_FORMAT)}
                            </Typography>
                        </Typography>
                        <Typography variant="subtitle1" sx={{ marginBottom: "42px" }}>
                            Time:
                            <Typography variant="subtitle1" sx={{ fontWeight: "bold", display: "inline-block", marginLeft: "5px" }}>
                                {moment(selectedList?.createdOn).format(TIME_FORMAT.TIME)}
                            </Typography>
                        </Typography>

                        <Button
                            onClick={closeDeleteDialog}
                            sx={{
                                border: "1px solid",
                                marginRight: "20px",
                                width: "150px",
                                borderColor: (theme) => theme.palette.button.main,
                                color: (theme) => theme.palette.button.main,
                                textTransform: "capitalize",
                                "&:hover": {
                                    borderColor: (theme) => theme.palette.button.main
                                }
                            }}
                        >
                            {locales[language].NO}
                        </Button>
                        <Button
                            autoFocus
                            onClick={onDeleteDialogYesClick}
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
                            {locales[language].YES}
                        </Button>
                    </DialogContentText>
                </DialogContent>
            </Dialog>
        </>
    )
}

export default DeleteNote