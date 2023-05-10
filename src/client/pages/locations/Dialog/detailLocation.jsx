import React, { useState, lazy } from "react";
import { Dialog, Grid, DialogContent, Typography, IconButton, Paper } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import DialogTitle from "@mui/material/DialogTitle";
import { locales } from "@translations";
import { useSelector } from "react-redux";
import { styleData } from "../locationsStyles";

const DetailLocation = ({ openRow, closeRowDialog, data }) => {
  console.log(data, 'Amogh');
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const [onClose, setClose] = useState(openRow);

  const myTheme = createTheme({});

  console.log("data: ", data);

  return (
    <div>
      <Dialog
        fullWidth
        maxWidth="lg"
        aria-labelledby="responsive-dialog-title"
        title={locales[language].VIEW_LOCATION}
        open={openRow}
        actions={[{ text: locales[language].CLOSE }]}
      >
        <Paper variant="outlined" sx={{ margin: "24px" }}>
          <DialogTitle
            id="responsive-dialog-title"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.contrastText
            }}
          >
            <Typography sx={styleData.detailTitle}>{locales[language].LOCATION_DETAILS}</Typography>
            <IconButton
              sx={{
                position: "absolute",
                left: "950px",
                top: "35px",
                color: (theme) => theme.palette.grey[500]
              }}
              onClick={closeRowDialog}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <hr></hr>

          <DialogContent sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
            <Grid container spacing={2} sx={{ marginTop: "10px" }}>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="name">
                  {locales[language].LOCATION}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.name ? data.name : "--"}</Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="code">
                  {locales[language].CODE}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.code ? data.code : "--"}</Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="address">
                  {" "}
                  {locales[language].ADDRESS_LINE1}
                </Typography>
                <Typography sx={({ wordBreak: "break-word" }, styleData.detailData)}>
                  {data?.address1 ? data.address1 : "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="address">
                  {" "}
                  {locales[language].ADDRESS_LINE2}
                </Typography>
                <Typography sx={({ wordBreak: "break-word" }, styleData.detailData)}>
                  {data?.address2 ? data.address2 : "--"}
                </Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="country">
                  {locales[language].COUNTRY}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.country ? data.country : "--"}</Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="state">
                  {locales[language].STATE}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.state ? data.state : "--"}</Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="country">
                  {locales[language].CITY}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.city ? data.city : "--"}</Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="phone">
                  {locales[language].PHONE_NUMBER}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.phone ? data.phone : "--"}</Typography>
              </Grid>
              <Grid item lg={4}>
                <Typography sx={styleData.detailDataLable} name="zip">
                  {locales[language].ZIP}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.zip ? data.zip : "--"}</Typography>
              </Grid>
              <Grid item lg={12}>
                <Typography sx={styleData.detailDataLable} name="notes">
                  {locales[language].NOTES}
                </Typography>
                <Typography sx={styleData.detailData}>{data?.notes ? data.notes : "--"}</Typography>
              </Grid>
            </Grid>
          </DialogContent>
        </Paper>
      </Dialog>
    </div>
  );
};

export default DetailLocation;
