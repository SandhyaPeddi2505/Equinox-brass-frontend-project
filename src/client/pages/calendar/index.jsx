import React, { useState, useEffect } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import { Scheduler } from "@aldabil/react-scheduler";
import { Box } from "@mui/material";
import InputLabel from "@mui/material/InputLabel";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { Typography } from "@mui/material";
import { format } from "date-fns";
import { useDispatch, useSelector } from "react-redux";
import { addEventDeteailsThunk } from "@redux/slices/calendarSlice";
import { editEventDeteailsThunk } from "@redux/slices/calendarSlice";
import { deleteEventDeteailsThunk } from "@redux/slices/calendarSlice";
import { ACTION_OPTIONS } from "@config/app-config";
import { STATES } from "@config/app-config";
import { PayPerEventIcon, CyclingBookableIcon, SecurityIcon } from "@assets/images";
const CalenderView = () => {
  const calenderEvent = useSelector((state) => state.calendarReducer.eventListing.data);
  const calenderResource = useSelector((state) => state.calendarReducer.resourceListing.data);
  const loadingResource = useSelector((state) => state.calendarReducer.resourceListing.loading);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(true);

  const fetchRemote = async () => {
    //default syntax to write and bind getapi responce to calender on every event action,re-run on every get call or update event changes the ###data
    return new Promise((res) => {
      setTimeout(() => {
        let data =
          calenderEvent &&
          calenderEvent?.map((ev) => ({
            admin_id: ev.admin_id,
            id: ev.id,
            event_id: ev.event_id,
            desc: ev.desc,
            title: ev.title,
            start: new Date(ev.start),
            end: new Date(ev.end)
          }));
        res(data); // whenever data chages this method fetch remote will called
      }, 1000);
    });
  };

  const handleConfirm = async (event, action) => {
    return new Promise((res) => {
      var newEvents = calenderEvent?.filter((item) => item.event_id === event.event_id); // filtering details to get id for edit event

      //in a popup its resolving the following action
      if (action === ACTION_OPTIONS.EDIT.toLowerCase()) {
        setTimeout(() => {
          dispatch(
            editEventDeteailsThunk({
              id: newEvents[0].id,
              admin_id: event.admin_id,
              event_id: event.event_id,
              title: event.title,
              start: event.start,
              end: event.end
            })
          )
            .unwrap()
            .then((resp) => {
              // handle result here
              setTime(res, event, false);
            })
            .catch((err) => {
              // handle error here
              setTime(res, event, true);
            });
        }, 1000);
      } else if (action === ACTION_OPTIONS.CREATE.toLowerCase()) {
        dispatch(
          addEventDeteailsThunk({
            event_id: Math.floor(Math.random() * 1000),
            admin_id: event.admin_id,
            title: event.title,
            start: event.start,
            end: event.end
          })
        )
          .unwrap()
          .then((resp) => {
            // handle result here
            setTime(res, event, false);
          })
          .catch((err) => {
            // handle error here
            setTime(res, event, true);
          });
      }
    });
  };

  const setTime = async (res, event, bool) => {
    if (bool) {
      // true for error
      await res({}); //this will resolve the promise and wont display oprated event as its in error
    } else {
      await res({ ...event, event_id: event.event_id || Math.random() }); // default syntax to dispay the oprated event
    }
  };

  const handleDrop = (droppedOn, updatedEvent, originalEvent) => {
    return new Promise((res) => {
      setTimeout(() => {
        // default syntax to dont show this event on calender
        dispatch(
          editEventDeteailsThunk({
            id: updatedEvent.id,
            admin_id: updatedEvent.admin_id,
            event_id: updatedEvent.event_id,
            title: updatedEvent.title,
            start: updatedEvent.start,
            end: updatedEvent.end
          })
        )
          .unwrap()
          .then((resp) => {
            // handle result here
            res({ ...updatedEvent });
          })
          .catch((err) => {
            // handle error here
            res({});
          });
      }, 3000);
    });
  };
  const handleDelete = async (deletedId) => {
    //default method to delete the event
    var deletedIdEvents = calenderEvent.filter((item) => item.event_id === deletedId);
    return new Promise((res) => {
      setTimeout(() => {
        // default syntax to dont show this event on calender
        dispatch(
          deleteEventDeteailsThunk({
            id: deletedIdEvents[0].id
          })
        )
          .unwrap()
          .then((resp) => {
            // handle result here
            res(deletedId);
          })
          .catch((err) => {
            // handle error here
            res({});
          });
      }, 3000);
    });
  };

  return (
    <>
      {loadingResource ? (
        STATES.LOADING
      ) : (
        <Box sx={{ width: "67.9%", backgroundColor: "#fff" }}>
          <Scheduler
            getRemoteEvents={fetchRemote}
            resourceFields={{
              idField: "admin_id",
              textField: "title",
              subTextField: "mobile",
              avatarField: "avatar",
              colorField: "color"
            }}
            eventRenderer={(event) => {
              return (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    background: "#757575"
                  }}
                >
                  <div style={{ height: 20 }}>
                    {event.start.toLocaleTimeString("en-US", {
                      timeStyle: "short"
                    })}
                  </div>
                  <div>
                    {event.title}
                    <img src={PayPerEventIcon} alt="React Image" />
                  </div>
                  <div>{event.desc}</div>
                  <div style={{ height: 20 }}>{event.end.toLocaleTimeString("en-US", { timeStyle: "short" })}</div>
                </div>
              );
            }}
            resources={calenderResource}
            resourceViewMode={"default"}
            onConfirm={handleConfirm} // this is on confirm btn handler on popup
            onDelete={handleDelete} // this is on delete btn handler on popup
            editable={true}
            height={400}
            view="day" //default view of calender
            week={{
              weekDays: [0, 1, 2, 3, 4, 5, 6], //total num of days to show
              weekStartOn: 1, //start day in num format
              startHour: 7, //morning 1 am
              endHour: 24, //night 11pm
              step: 30, // time span
              navigation: true // to show the calender
            }}
            day={{
              startHour: 7, //morning 1 am
              endHour: 24, //night 11pm
              step: 30, // time span
              navigation: true // to show the calender
            }}
            month={{
              weekDays: [0, 1, 2, 3, 4, 5, 6], //total num of days to show
              weekStartOn: 1, //start day in num format
              startHour: 7, //morning 1 am
              endHour: 24, //night 11pm
              step: 30, // time span
              navigation: true // to show the calender
            }}
            dialogMaxWidth={"lg"} //original dialog width
            onEventClick={(e) => {}}
            fields={[
              //these are the fields for resource dropdun in edit and add
              {
                name: "admin_id",
                type: "select",
                options: calenderResource.map((res) => {
                  return {
                    id: res.admin_id,
                    text: `${res.title}`,
                    value: res.admin_id //Should match "name" property
                  };
                }),
                config: { label: "Trainer", required: true }
              }
            ]}
            onEventDrop={handleDrop} //drop event from here and there
            // customViewer={(
            //   event,
            //   close // for view the event
            // ) => (
            //   <Box>
            //     {console.log("event details", event)}
            //     <Dialog fullScreen open={open} onClose={close}>
            //       <Typography variant="h6">Event Details</Typography>
            //       <DialogContent>
            //         <DialogContentText>
            //           <InputLabel>Title : {event.title}</InputLabel>
            //           <InputLabel>Desc : {event.desc}</InputLabel>
            //           <InputLabel>Event ID : {event.event_id}</InputLabel>
            //         </DialogContentText>
            //         <DialogContentText>
            //           <InputLabel>Start: {format(event.start, "MM/dd/yyyy h:mm a")}</InputLabel>
            //           <InputLabel>End: {format(event.end, "MM/dd/yyyy h:mm a")}</InputLabel>
            //         </DialogContentText>
            //       </DialogContent>
            //       <DialogActions>
            //         <Button onClick={close}>Cancel</Button>
            //       </DialogActions>
            //     </Dialog>
            //   </Box>
            // )}
            // customEditor={(
            //   scheduler // for add the event
            // ) => (
            //   <Box>
            //     {console.log("scheduler", new Date(scheduler?.state.end.value))}
            //     <Dialog fullScreen open={true}>
            //       <DialogTitle> Event</DialogTitle>
            //       <DialogContent>
            //         <DialogContentText>
            //           <InputLabel shrink>start:</InputLabel>
            //           <TextField label="Title" defaultValue={scheduler} fullWidth />
            //           <InputLabel shrink>End:</InputLabel>
            //         </DialogContentText>
            //         <DialogContentText>
            //           <InputLabel shrink>Desc:</InputLabel>
            //         </DialogContentText>
            //       </DialogContent>
            //       <DialogActions>
            //         <Button onClick={scheduler.close}>Cancel</Button>
            //         <Button onClick={(event) => handleConfirm(scheduler, event)}>Confirm</Button>
            //       </DialogActions>
            //     </Dialog>
            //   </Box>
            // )}
          />
        </Box>
      )}
    </>
  );
};

export default CalenderView;
