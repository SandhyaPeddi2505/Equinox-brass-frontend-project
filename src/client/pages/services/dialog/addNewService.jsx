import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Dialog, Container, Typography, Divider, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AddNewServiceForm from "@pages/services/main/AddNewServiceForm";
import AddNewServiceSummary from "@pages/services/main/AddNewServiceSummary";
import Stepper from "@components/stepper";
import ServiceStyles from "../ServicesStyleConstants";
import GroupwiseCheckBoxes from "@components/groupwiseCheckboxes";
import { createServiceDetails } from "@redux/slices/serviceDetails";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";
import { addServicesData } from "@redux/slices/services.slice";
import addOnsData from "@utils/services.json";
import { locales } from "@translations";

const AddNewServiceDialog = ({ open, handleClose, serviceGroup }) => {
  const formRef = useRef();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = new useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [selectedAddOnsList, setSelectedAddOnsList] = useState([]);
  const [selectedComplList, setSelectedComplList] = useState([]);
  //const [isSubmitDataOnFinalStep, setIsSubmitDataOnFinalStep] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    getValues,
    setValue
  } = useForm({
    defaultValues: {
      name: "",
      serviceGroupId: "",
      description: "",
      serviceType: "regular",
      basePrice: null,
      serviceCode: "",
      isPricingByLocation: null,
      duration: null,
      preparationTime: null,
      cleanUpTime: null,
      instructions: "",
      locationDefault: null,
      addOns: null,
      complementaryServices: null
    }
  });
  
  const isEmpty = (obj) => {
    for (const prop in obj) {
      if (Object.hasOwn(obj, prop)) {
        return false;
      }
    }
    return true;
  }

  useEffect(() => {
    console.log(currentStep);
  }, [currentStep])

  useEffect(() => {
    errors.error = 'Initial Load'
  },[]);
  

  const onSubmit = (data) => {
    setLoading(true);
    dispatch(createServiceDetails(data))
      .unwrap()
      .then((resp) => {
        dispatch(
          showSnackBar({
            open: true,
            message: locales[language].SERVICE_CREATED,
            type: "success"
          })
        );
        dispatch(getServiceGroups());
        reset();
        setLoading(false);
        handleClose();
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        dispatch(getServiceGroups());
        setLoading(false);
      });
  };

  const saveAddOnsData = (data) => {
    setValue("addOns", data);
    setSelectedAddOnsList(data);
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
    setValue("complementaryServices", data);
    setSelectedComplList(data);
    dispatch(addServicesData(data));
  };

  const onSubmitCallBack = (proceed) => {
    console.log(currentStep, proceed);
    console.log(isEmpty(errors)); 
    formRef.current.requestSubmit()
    isEmpty(errors) && proceed();
  };

  const stepDefinations = [
    {
      stepCount: 0,
      caption: locales[language].DETAILS,
      renderComponent: (
        <Box sx={{ margin: "0 32px 0 56px" }}>
          <AddNewServiceForm
            serviceGroup={serviceGroup}
            setLoading={setLoading}
            control={control}
            errors={errors}
            register={register}
          />
        </Box>
      )
    },
    {
      stepCount: 1,
      caption: locales[language].ADDONS,
      renderComponent: (
        <>
          <Box sx={{ margin: "0 32px 0 56px" }}>
            <Typography sx={{ fontWeight: "700", fontSize: "14px", color: "#44455D", marginBottom: "8px" }}>
              Create Add ons for ‘The ultimate’{" "}
            </Typography>
            <Divider sx={{ mt: 4, mb: 4 }}></Divider>
            <GroupwiseCheckBoxes
              checkBoxData={addOnsData}
              saveCheckBoxData={saveAddOnsData}
              type="addOn"
              currentDataID={3}
              selectedDataIDs={selectedAddOnsList}
              register={register}
              control={control}
              setValue={setValue}
              editable={false}
              errors={errors}
            />
          </Box>
        </>
      )
    },
    {
      stepCount: 2,
      caption: locales[language].COMPLIMENTRY,
      renderComponent: (
        <Box sx={{ margin: "0 32px 0 56px" }}>
          <Typography sx={{ fontWeight: "700", fontSize: "14px", color: "#44455D", marginBottom: "8px" }}>
            Create Complimentary Service for ‘The ultimate’{" "}
          </Typography>
          <Divider sx={{ mt: 4, mb: 4 }}></Divider>
          <GroupwiseCheckBoxes
            sx={{ margin: "0 16px" }}
            checkBoxData={addOnsData}
            saveCheckBoxData={saveCompleData}
            type="regular"
            currentDataID={3}
            selectedDataIDs={selectedComplList}
            register={register}
            control={control}
            setValue={setValue}
            editable={false}
          />
        </Box>
      )
    },
    {
      stepCount: 3,
      caption: locales[language].SERVICE_DETAILS_SUMMARY,
      renderComponent: (
        <Box sx={{ margin: "0 32px 0 56px" }}>
          <AddNewServiceSummary getValues={getValues} addOnsData={addOnsData} />
        </Box>
      )
    }
  ];

  return (
    <>
      <Dialog
        open={open}
        loading={isLoading}
        maxWidth={ServiceStyles().dialogBoxMaxWidth}
        onClose={handleClose}
        PaperProps={ServiceStyles().dialogBoxPaperProps}
        fullWidth
      >
        {currentStep}
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <form onSubmit={currentStep === stepDefinations && stepDefinations?.length - 1 ? handleSubmit(onSubmit) : handleSubmit(void(0))} ref={formRef}>
            <Stepper
              stepDefinations={stepDefinations}
              handleClose={handleClose}
              showBackButton={true}
              submitButtonText={locales[language].CREATE_SERVICE}
              submitButtonCallBack={onSubmitCallBack}
              setCurrentStep={setCurrentStep}
            />
          </form>
        </Container>
      </Dialog>
    </>
  );
};

export default AddNewServiceDialog;
