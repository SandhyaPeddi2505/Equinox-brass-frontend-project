import {
  Avatar,
  Box,
  Button,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import { Close, KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

import { Link } from "react-router-dom";
import NotesIcon from "@assets/images/svg/notesIcon.svg";
import React from "react";
import VisaIcon from "@assets/images/svg/visa.svg";
import { useState } from "react";

const BookingSummary = () => {
  const [gratuity, setGratuity] = useState(false);
  const [recurringCharges, setRecurringCharges] = useState(false);
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason !== "backdropClick") {
      setOpen(false);
    }
  };
  //   return (
  //     <Box>
  //       <Grid container>
  //         <Grid item lg={3}>
  //           <Box sx={{ margin: "24px" }}>
  //             <Box sx={{ display: "flex", marginBottom: "24px" }}>
  //               <Avatar />
  //               <Box sx={{ marginLeft: "12px" }}>
  //                 <Typography
  //                   sx={{ fontWeight: "600", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //                 >
  //                   Allean Brewer
  //                 </Typography>
  //                 <Typography
  //                   sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                 >
  //                   {" "}
  //                   Member ID - 001 386
  //                 </Typography>
  //               </Box>
  //             </Box>
  //             <Divider sx={{ marginBottom: "28px" }} />
  //             <Box sx={{ marginBottom: "28px" }}>
  //               <Typography sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}>
  //                 Date
  //               </Typography>
  //               <Typography
  //                 sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //               >
  //                 03/18/2023
  //               </Typography>
  //             </Box>
  //             <Box sx={{ marginBottom: "28px" }}>
  //               <Typography sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}>
  //                 Recurring event
  //               </Typography>
  //               <Typography
  //                 sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //               >
  //                 03/18/2023
  //               </Typography>
  //               <Typography sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}>
  //                 Every Monday & Friday
  //               </Typography>
  //             </Box>
  //             <Box sx={{ marginBottom: "28px" }}>
  //               <Typography sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}>
  //                 Time
  //               </Typography>
  //               <Typography
  //                 sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //               >
  //                 10:00 AM - 11:00 AM
  //               </Typography>
  //             </Box>
  //             <Box sx={{ marginBottom: "28px" }}>
  //               <Typography sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}>
  //                 Location
  //               </Typography>
  //               <Typography
  //                 sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //               >
  //                 Dallas Market Place
  //               </Typography>
  //             </Box>
  //             <Box sx={{ marginBottom: "28px" }}>
  //               <Typography sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}>
  //                 Practitioner
  //               </Typography>
  //               <Typography
  //                 sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //               >
  //                 Alley , Jane
  //               </Typography>
  //             </Box>
  //             <Box sx={{ marginBottom: "28px" }}>
  //               <Typography sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}>
  //                 Services
  //               </Typography>
  //               <Box sx={{ display: "flex", gap: "6px" }}>
  //                 <Typography
  //                   sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                 >
  //                   Alley
  //                 </Typography>
  //                 <Typography
  //                   sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //                 >
  //                   The ultimate
  //                 </Typography>
  //               </Box>
  //               <Box sx={{ display: "flex", gap: "6px" }}>
  //                 <Typography
  //                   sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                 >
  //                   Kristen
  //                 </Typography>
  //                 <Typography
  //                   sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
  //                 >
  //                   Body Scrub
  //                 </Typography>
  //               </Box>
  //             </Box>
  //           </Box>
  //         </Grid>
  //         <Divider orientation="vertical" flexItem></Divider>
  //         <Grid item lg={8} sx={{ padding: "24px", backgroundColor: "#F5F5F5" }}>
  //           <Grid container spacing={3} sx={{ marginTop: "24px" }}>
  //             <Grid item lg={6}>
  //               <Paper
  //                 sx={{
  //                   backgroundColor: (theme) => theme.palette.primary.contrastText,
  //                   height: "100%",
  //                   maxHeight: "100vh",
  //                   overflowY: "auto",
  //                   border: 1,
  //                   borderColor: (theme) => theme.palette.secondary.lightGrey,
  //                   borderRadius: "8px"
  //                 }}
  //               >
  //                 <Box sx={{ margin: "50px" }}>
  //                   <Box
  //                     sx={{
  //                       display: "flex",
  //                       justifyContent: "space-between",
  //                       borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
  //                       padding: 2
  //                     }}
  //                   >
  //                     <Typography
  //                       sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                     >
  //                       Description
  //                     </Typography>
  //                     <Typography
  //                       sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                     >
  //                       Rate
  //                     </Typography>
  //                   </Box>
  //                   <Box
  //                     sx={{
  //                       borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
  //                       padding: 1.5
  //                     }}
  //                   >
  //                     <Box sx={{ backgroundColor: "#F9FAFD", padding: "12px" }}>
  //                       <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
  //                         <Typography
  //                           sx={{ fontWeight: "600", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                         >
  //                           Microdermabrasion Face
  //                         </Typography>
  //                         <Box sx={{ display: "flex", gap: 1 }}>
  //                           <Typography
  //                             sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                           >
  //                             $200.00
  //                           </Typography>
  //                           <Close sx={{ marginLeft: "12px", color: (theme) => theme.palette.button.main }} />
  //                         </Box>
  //                       </Box>

  //                       <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
  //                         <Typography
  //                           sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                         >
  //                           ADD ON Oxygen Therapy
  //                         </Typography>
  //                         <Box sx={{ display: "flex", gap: 1 }}>
  //                           <Typography
  //                             sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                           >
  //                             $100.00
  //                           </Typography>
  //                           <Close sx={{ marginLeft: "12px", color: (theme) => theme.palette.button.main }} />
  //                         </Box>
  //                       </Box>
  //                       <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
  //                         <Typography
  //                           sx={{ fontWeight: "600", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                         >
  //                           Microdermabrasion Face
  //                         </Typography>
  //                         <Box sx={{ display: "flex", gap: 1 }}>
  //                           <Typography
  //                             sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                           >
  //                             $170.00
  //                           </Typography>
  //                           <Close sx={{ marginLeft: "12px", color: (theme) => theme.palette.button.main }} />
  //                         </Box>
  //                       </Box>
  //                     </Box>
  //                     <Link>Add More</Link>
  //                   </Box>
  //                   <Box sx={{ borderBottom: "1px solid rgba(0, 0, 0, 0.12)", padding: 2 }}>
  //                     <Box
  //                       sx={{
  //                         display: "flex",
  //                         justifyContent: "space-between"
  //                       }}
  //                     >
  //                       <Typography
  //                         sx={{ fontWeight: "600", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                       >
  //                         Gratuity
  //                       </Typography>
  //                       <Box sx={{ display: "flex", gap: "12px" }}>
  //                         <Typography>(20%) $94.00</Typography>

  //                         <IconButton aria-label="expand row" size="small" onClick={() => setGratuity(!gratuity)}>
  //                           {gratuity ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
  //                         </IconButton>
  //                       </Box>
  //                     </Box>
  //                     <Collapse in={gratuity} timeout="auto" unmountOnExit>
  //                       <Box sx={{ display: "flex", gap: "12px" }}>
  //                         <Box
  //                           sx={{
  //                             width: "10%",
  //                             paddingLeft: "12px",
  //                             paddingRight: "40px",
  //                             paddingTop: "6px",
  //                             paddingBottom: "6px",
  //                             border: "1px solid rgba(0, 0, 0, 0.12)"
  //                           }}
  //                         >
  //                           <Typography>15%</Typography>
  //                         </Box>
  //                         <Box
  //                           sx={{
  //                             width: "10%",
  //                             paddingLeft: "12px",
  //                             paddingRight: "40px",
  //                             paddingTop: "6px",
  //                             paddingBottom: "6px",
  //                             border: "1px solid rgba(0, 0, 0, 0.12)"
  //                           }}
  //                         >
  //                           <Typography>18%</Typography>
  //                         </Box>
  //                         <Box
  //                           sx={{
  //                             width: "10%",
  //                             paddingLeft: "12px",
  //                             paddingRight: "40px",
  //                             paddingTop: "6px",
  //                             paddingBottom: "6px",
  //                             border: "1px solid rgba(0, 0, 0, 0.12)"
  //                           }}
  //                         >
  //                           <Typography>20%</Typography>
  //                         </Box>
  //                         <Box
  //                           sx={{
  //                             width: "10%",
  //                             paddingLeft: "5px",
  //                             paddingRight: "60px",
  //                             paddingTop: "6px",
  //                             paddingBottom: "6px",
  //                             border: "1px solid rgba(0, 0, 0, 0.12)"
  //                           }}
  //                         >
  //                           <Typography>Custom</Typography>
  //                         </Box>
  //                         <Box
  //                           sx={{
  //                             width: "10%",
  //                             paddingLeft: "12px",
  //                             paddingRight: "40px",
  //                             paddingTop: "6px",
  //                             paddingBottom: "6px",
  //                             border: "1px solid rgba(0, 0, 0, 0.12)"
  //                           }}
  //                         >
  //                           <Typography>Cash</Typography>
  //                         </Box>
  //                       </Box>
  //                     </Collapse>
  //                   </Box>
  //                   <Box
  //                     sx={{
  //                       borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
  //                       padding: 2
  //                     }}
  //                   >
  //                     <Box sx={{ display: "flex", justifyContent: "space-between" }}>
  //                       <Typography
  //                         sx={{ fontWeight: "600", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                       >
  //                         Recurring Charges
  //                       </Typography>
  //                       <Box sx={{ display: "flex", gap: "12px" }}>
  //                         <Typography>$785.00</Typography>
  //                         <IconButton
  //                           aria-label="expand row"
  //                           size="small"
  //                           onClick={() => setRecurringCharges(!recurringCharges)}
  //                         >
  //                           {recurringCharges ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
  //                         </IconButton>
  //                       </Box>
  //                     </Box>
  //                     <Collapse in={recurringCharges} timeout="auto" unmountOnExit>
  //                       <Box
  //                         sx={{
  //                           backgroundColor: "#F7F5FD",
  //                           paddingTop: "12px",
  //                           paddingLeft: "12px"
  //                         }}
  //                       >
  //                         <Typography
  //                           sx={{ fontWeight: "600", fontSize: "14px", color: (theme) => theme.palette.header.groupText }}
  //                         >
  //                           Recurring Event details
  //                         </Typography>
  //                         <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
  //                           <Typography
  //                             sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                           >
  //                             Duration
  //                           </Typography>
  //                           <Typography
  //                             sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                           >
  //                             04/18/2023 to 09/18/2023
  //                           </Typography>
  //                         </Box>
  //                         <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
  //                           <Typography
  //                             sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                           >
  //                             Occurs every
  //                           </Typography>
  //                           <Typography
  //                             sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
  //                           >
  //                             Monday & Friday
  //                           </Typography>
  //                         </Box>
  //                       </Box>
  //                     </Collapse>
  //                   </Box>
  //                   <Box
  //                     sx={{
  //                       borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
  //                       padding: 1.5
  //                     }}
  //                   >
  //                     <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
  //                       <Typography>Sub total</Typography>

  //                       <Typography>$1275.00</Typography>
  //                     </Box>
  //                     <Box sx={{ display: "flex", justifyContent: "space-between" }}>
  //                       <Typography>Tax</Typography>
  //                       <Typography>$25.00</Typography>
  //                     </Box>
  //                   </Box>
  //                   <Box
  //                     sx={{
  //                       display: "flex",
  //                       justifyContent: "space-between",
  //                       marginTop: "60px"
  //                     }}
  //                   >
  //                     <Typography
  //                       sx={{ fontWeight: "600", fontSize: "16px", color: (theme) => theme.palette.header.groupText }}
  //                     >
  //                       Grand Total
  //                     </Typography>
  //                     <Typography
  //                       sx={{ fontWeight: "600", fontSize: "16px", color: (theme) => theme.palette.header.groupText }}
  //                     >
  //                       $1300.00
  //                     </Typography>
  //                   </Box>
  //                 </Box>
  //               </Paper>
  //             </Grid>
  //             <Grid item lg={6}>
  //               <Paper
  //                 sx={{
  //                   backgroundColor: (theme) => theme.palette.primary.contrastText,
  //                   height: "100%",
  //                   maxHeight: "100vh",
  //                   overflowY: "auto",
  //                   border: 1,
  //                   borderColor: (theme) => theme.palette.secondary.lightGrey,
  //                   borderRadius: "8px"
  //                 }}
  //               >
  //                 <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
  //                   <Typography
  //                     sx={{
  //                       fontWeight: "600",
  //                       fontSize: "12px",
  //                       color: (theme) => theme.palette.header.groupText,
  //                       textAlign: "center"
  //                     }}
  //                   >
  //                     {" "}
  //                     Please select to card to make payment of $545
  //                   </Typography>
  //                   <TextField
  //                     size="small"
  //                     fullWidth
  //                     InputProps={{
  //                       endAdornment: (
  //                         <InputAdornment position="end">
  //                           <img src={VisaIcon} />
  //                         </InputAdornment>
  //                       )
  //                     }}
  //                   />

  //                   <Box
  //                     sx={{
  //                       border: "1px solid",
  //                       padding: 1,
  //                       marginTop: "24px",
  //                       marginBottom: "24px",
  //                       textAlign: "center",
  //                       fontWeight: "400",
  //                       fontSize: "12px",
  //                       color: (theme) => theme.palette.secondary.grey
  //                     }}
  //                   >
  //                     Add New Card
  //                   </Box>
  //                   <Box
  //                     sx={{
  //                       border: "1px solid",
  //                       padding: 1,
  //                       marginTop: "24px",
  //                       marginBottom: "24px",
  //                       fontWeight: "400",
  //                       fontSize: "12px",
  //                       textAlign: "center",
  //                       color: (theme) => theme.palette.secondary.grey
  //                     }}
  //                   >
  //                     Add Gift Card
  //                   </Box>
  //                 </Box>
  //               </Paper>
  //             </Grid>
  //             <Grid item lg={12} sx={{ marginTop: "50px" }}>
  //               <Paper
  //                 sx={{
  //                   backgroundColor: (theme) => theme.palette.primary.contrastText,
  //                   height: "100%",
  //                   maxHeight: "100vh",
  //                   overflowY: "auto",
  //                   border: 1,
  //                   borderColor: (theme) => theme.palette.secondary.lightGrey,
  //                   borderRadius: "8px"
  //                 }}
  //               >
  //                 <Box sx={{ margin: "24px" }}>
  //                   <Box sx={{ display: "flex", marginBottom: "24px", gap: 1 }}>
  //                     <img src={NotesIcon} />
  //                     <Typography
  //                       sx={{ fontWeight: "400", fontSize: "14px", color: (theme) => theme.palette.header.groupText }}
  //                     >
  //                       Notes
  //                     </Typography>
  //                   </Box>
  //                   <Typography
  //                     sx={{
  //                       fontWeight: "400",
  //                       fontSize: "12px",
  //                       color: (theme) => theme.palette.secondary.grey
  //                     }}
  //                   >
  //                     Customer has a sensitive skin.
  //                   </Typography>
  //                 </Box>
  //               </Paper>
  //             </Grid>
  //           </Grid>
  //         </Grid>
  //       </Grid>
  //     </Box>
  //   );
  // };

  return (
    <div>
      <Button onClick={handleClickOpen}>Open select dialog</Button>
      <Dialog disableEscapeKeyDown open={open} onClose={handleClose} fullWidth maxWidth="lg">
        <DialogTitle>Fill the form</DialogTitle>
        <DialogContent>
          <Box>
            <Grid container>
              <Grid item lg={3}>
                <Box sx={{ margin: "24px" }}>
                  <Box sx={{ display: "flex", marginBottom: "24px" }}>
                    <Avatar />
                    <Box sx={{ marginLeft: "12px" }}>
                      <Typography
                        sx={{ fontWeight: "600", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                      >
                        Allean Brewer
                      </Typography>
                      <Typography
                        sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                      >
                        {" "}
                        Member ID - 001 386
                      </Typography>
                    </Box>
                  </Box>
                  <Divider sx={{ marginBottom: "28px" }} />
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography
                      sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                    >
                      Date
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                    >
                      03/18/2023
                    </Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography
                      sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                    >
                      Recurring event
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                    >
                      03/18/2023
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                    >
                      Every Monday & Friday
                    </Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography
                      sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                    >
                      Time
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                    >
                      10:00 AM - 11:00 AM
                    </Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography
                      sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                    >
                      Location
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                    >
                      Dallas Market Place
                    </Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography
                      sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                    >
                      Practitioner
                    </Typography>
                    <Typography
                      sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                    >
                      Alley , Jane
                    </Typography>
                  </Box>
                  <Box sx={{ marginBottom: "28px" }}>
                    <Typography
                      sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                    >
                      Services
                    </Typography>
                    <Box sx={{ display: "flex", gap: "6px" }}>
                      <Typography
                        sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                      >
                        Alley
                      </Typography>
                      <Typography
                        sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                      >
                        The ultimate
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", gap: "6px" }}>
                      <Typography
                        sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                      >
                        Kristen
                      </Typography>
                      <Typography
                        sx={{ fontWeight: "500", fontSize: "13px", color: (theme) => theme.palette.header.groupText }}
                      >
                        Body Scrub
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
              {/* <Divider orientation="vertical" flexItem></Divider> */}
              <Grid item lg={9} sx={{ padding: "24px", backgroundColor: "#F5F5F5" }}>
                <Grid container spacing={3} sx={{ marginTop: "24px" }}>
                  <Grid item lg={6}>
                    <Paper
                      sx={{
                        backgroundColor: (theme) => theme.palette.primary.contrastText,
                        height: "100%",
                        maxHeight: "100vh",
                        overflowY: "auto",
                        border: 1,
                        borderColor: (theme) => theme.palette.secondary.lightGrey,
                        borderRadius: "8px"
                      }}
                    >
                      <Box sx={{ margin: "50px" }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            padding: 2
                          }}
                        >
                          <Typography
                            sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                          >
                            Description
                          </Typography>
                          <Typography
                            sx={{ fontWeight: "400", fontSize: "12px", color: (theme) => theme.palette.secondary.grey }}
                          >
                            Rate
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            padding: 1.5
                          }}
                        >
                          <Box sx={{ backgroundColor: "#F9FAFD", padding: "12px" }}>
                            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                              <Typography
                                sx={{
                                  fontWeight: "600",
                                  fontSize: "12px",
                                  color: (theme) => theme.palette.secondary.grey
                                }}
                              >
                                Microdermabrasion Face
                              </Typography>
                              <Box sx={{ display: "flex", gap: 1 }}>
                                <Typography
                                  sx={{
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: (theme) => theme.palette.secondary.grey
                                  }}
                                >
                                  $200.00
                                </Typography>
                                <Close sx={{ marginLeft: "12px", color: (theme) => theme.palette.button.main }} />
                              </Box>
                            </Box>

                            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                              <Typography
                                sx={{
                                  fontWeight: "400",
                                  fontSize: "12px",
                                  color: (theme) => theme.palette.secondary.grey
                                }}
                              >
                                ADD ON Oxygen Therapy
                              </Typography>
                              <Box sx={{ display: "flex", gap: 1 }}>
                                <Typography
                                  sx={{
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: (theme) => theme.palette.secondary.grey
                                  }}
                                >
                                  $100.00
                                </Typography>
                                <Close sx={{ marginLeft: "12px", color: (theme) => theme.palette.button.main }} />
                              </Box>
                            </Box>
                            <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                              <Typography
                                sx={{
                                  fontWeight: "600",
                                  fontSize: "12px",
                                  color: (theme) => theme.palette.secondary.grey
                                }}
                              >
                                Microdermabrasion Face
                              </Typography>
                              <Box sx={{ display: "flex", gap: 1 }}>
                                <Typography
                                  sx={{
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: (theme) => theme.palette.secondary.grey
                                  }}
                                >
                                  $170.00
                                </Typography>
                                <Close sx={{ marginLeft: "12px", color: (theme) => theme.palette.button.main }} />
                              </Box>
                            </Box>
                          </Box>
                          <Link>Add More</Link>
                        </Box>
                        <Box sx={{ borderBottom: "1px solid rgba(0, 0, 0, 0.12)", padding: 2 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between"
                            }}
                          >
                            <Typography
                              sx={{
                                fontWeight: "600",
                                fontSize: "12px",
                                color: (theme) => theme.palette.secondary.grey
                              }}
                            >
                              Gratuity
                            </Typography>
                            <Box sx={{ display: "flex", gap: "12px" }}>
                              <Typography>(20%) $94.00</Typography>

                              <IconButton aria-label="expand row" size="small" onClick={() => setGratuity(!gratuity)}>
                                {gratuity ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                              </IconButton>
                            </Box>
                          </Box>
                          <Collapse in={gratuity} timeout="auto" unmountOnExit>
                            <Box sx={{ display: "flex", gap: "12px" }}>
                              <Box
                                sx={{
                                  width: "10%",
                                  paddingLeft: "12px",
                                  paddingRight: "40px",
                                  paddingTop: "6px",
                                  paddingBottom: "6px",
                                  border: "1px solid rgba(0, 0, 0, 0.12)"
                                }}
                              >
                                <Typography>15%</Typography>
                              </Box>
                              <Box
                                sx={{
                                  width: "10%",
                                  paddingLeft: "12px",
                                  paddingRight: "40px",
                                  paddingTop: "6px",
                                  paddingBottom: "6px",
                                  border: "1px solid rgba(0, 0, 0, 0.12)"
                                }}
                              >
                                <Typography>18%</Typography>
                              </Box>
                              <Box
                                sx={{
                                  width: "10%",
                                  paddingLeft: "12px",
                                  paddingRight: "40px",
                                  paddingTop: "6px",
                                  paddingBottom: "6px",
                                  border: "1px solid rgba(0, 0, 0, 0.12)"
                                }}
                              >
                                <Typography>20%</Typography>
                              </Box>
                              <Box
                                sx={{
                                  width: "10%",
                                  paddingLeft: "5px",
                                  paddingRight: "60px",
                                  paddingTop: "6px",
                                  paddingBottom: "6px",
                                  border: "1px solid rgba(0, 0, 0, 0.12)"
                                }}
                              >
                                <Typography>Custom</Typography>
                              </Box>
                              <Box
                                sx={{
                                  width: "10%",
                                  paddingLeft: "12px",
                                  paddingRight: "40px",
                                  paddingTop: "6px",
                                  paddingBottom: "6px",
                                  border: "1px solid rgba(0, 0, 0, 0.12)"
                                }}
                              >
                                <Typography>Cash</Typography>
                              </Box>
                            </Box>
                          </Collapse>
                        </Box>
                        <Box
                          sx={{
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            padding: 2
                          }}
                        >
                          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography
                              sx={{
                                fontWeight: "600",
                                fontSize: "12px",
                                color: (theme) => theme.palette.secondary.grey
                              }}
                            >
                              Recurring Charges
                            </Typography>
                            <Box sx={{ display: "flex", gap: "12px" }}>
                              <Typography>$785.00</Typography>
                              <IconButton
                                aria-label="expand row"
                                size="small"
                                onClick={() => setRecurringCharges(!recurringCharges)}
                              >
                                {recurringCharges ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                              </IconButton>
                            </Box>
                          </Box>
                          <Collapse in={recurringCharges} timeout="auto" unmountOnExit>
                            <Box
                              sx={{
                                backgroundColor: "#F7F5FD",
                                paddingTop: "12px",
                                paddingLeft: "12px"
                              }}
                            >
                              <Typography
                                sx={{
                                  fontWeight: "600",
                                  fontSize: "14px",
                                  color: (theme) => theme.palette.header.groupText
                                }}
                              >
                                Recurring Event details
                              </Typography>
                              <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                                <Typography
                                  sx={{
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: (theme) => theme.palette.secondary.grey
                                  }}
                                >
                                  Duration
                                </Typography>
                                <Typography
                                  sx={{
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: (theme) => theme.palette.secondary.grey
                                  }}
                                >
                                  04/18/2023 to 09/18/2023
                                </Typography>
                              </Box>
                              <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "12px" }}>
                                <Typography
                                  sx={{
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: (theme) => theme.palette.secondary.grey
                                  }}
                                >
                                  Occurs every
                                </Typography>
                                <Typography
                                  sx={{
                                    fontWeight: "400",
                                    fontSize: "12px",
                                    color: (theme) => theme.palette.secondary.grey
                                  }}
                                >
                                  Monday & Friday
                                </Typography>
                              </Box>
                            </Box>
                          </Collapse>
                        </Box>
                        <Box
                          sx={{
                            borderBottom: "1px solid rgba(0, 0, 0, 0.12)",
                            padding: 1.5
                          }}
                        >
                          <Box sx={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                            <Typography>Sub total</Typography>

                            <Typography>$1275.00</Typography>
                          </Box>
                          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                            <Typography>Tax</Typography>
                            <Typography>$25.00</Typography>
                          </Box>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            marginTop: "60px"
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: "600",
                              fontSize: "16px",
                              color: (theme) => theme.palette.header.groupText
                            }}
                          >
                            Grand Total
                          </Typography>
                          <Typography
                            sx={{
                              fontWeight: "600",
                              fontSize: "16px",
                              color: (theme) => theme.palette.header.groupText
                            }}
                          >
                            $1300.00
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>
                  <Grid item lg={6}>
                    <Paper
                      sx={{
                        backgroundColor: (theme) => theme.palette.primary.contrastText,
                        height: "100%",
                        maxHeight: "100vh",
                        overflowY: "auto",
                        border: 1,
                        borderColor: (theme) => theme.palette.secondary.lightGrey,
                        borderRadius: "8px"
                      }}
                    >
                      <Box sx={{ marginLeft: "30px", marginRight: "30px", marginTop: "30px" }}>
                        <Typography
                          sx={{
                            fontWeight: "600",
                            fontSize: "12px",
                            color: (theme) => theme.palette.header.groupText,
                            textAlign: "center"
                          }}
                        >
                          {" "}
                          Please select to card to make payment of $545
                        </Typography>
                        <TextField
                          size="small"
                          fullWidth
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <img src={VisaIcon} />
                              </InputAdornment>
                            )
                          }}
                        />

                        <Box
                          sx={{
                            border: "1px solid",
                            padding: 1,
                            marginTop: "24px",
                            marginBottom: "24px",
                            textAlign: "center",
                            fontWeight: "400",
                            fontSize: "12px",
                            color: (theme) => theme.palette.secondary.grey
                          }}
                        >
                          Add New Card
                        </Box>
                        <Box
                          sx={{
                            border: "1px solid",
                            padding: 1,
                            marginTop: "24px",
                            marginBottom: "24px",
                            fontWeight: "400",
                            fontSize: "12px",
                            textAlign: "center",
                            color: (theme) => theme.palette.secondary.grey
                          }}
                        >
                          Add Gift Card
                        </Box>
                      </Box>
                    </Paper>
                  </Grid>
                  <Grid item lg={12} sx={{ marginTop: "50px" }}>
                    <Paper
                      sx={{
                        backgroundColor: (theme) => theme.palette.primary.contrastText,
                        height: "100%",
                        maxHeight: "100vh",
                        overflowY: "auto",
                        border: 1,
                        borderColor: (theme) => theme.palette.secondary.lightGrey,
                        borderRadius: "8px"
                      }}
                    >
                      <Box sx={{ margin: "24px" }}>
                        <Box sx={{ display: "flex", marginBottom: "24px", gap: 1 }}>
                          <img src={NotesIcon} />
                          <Typography
                            sx={{
                              fontWeight: "400",
                              fontSize: "14px",
                              color: (theme) => theme.palette.header.groupText
                            }}
                          >
                            Notes
                          </Typography>
                        </Box>
                        <Typography
                          sx={{
                            fontWeight: "400",
                            fontSize: "12px",
                            color: (theme) => theme.palette.secondary.grey
                          }}
                        >
                          Customer has a sensitive skin.
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleClose}>Ok</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
export default BookingSummary;
