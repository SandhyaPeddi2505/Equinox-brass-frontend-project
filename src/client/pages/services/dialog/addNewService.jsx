import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Dialog, Container, Typography, Divider, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import AddNewServiceForm from "@pages/services/main/AddNewServiceForm";
import AddNewServiceSummary from "@pages/services/main/AddNewServiceSummary";
import Stepper from "@components/stepper";
import ServiceStyles from "../ServicesStyleConstants";
import GroupwiseCheckbox from "./serviceListCheckBox/groupwiseCheckbox";
import { createServiceDetails } from "@redux/slices/serviceDetails";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { showSnackBar } from "@redux/slices/global";
import { addServicesData } from "@redux/slices/services.slice";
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

  useEffect(() => {
    setValue("addOnEventTypeIds", selectedAddOnsList);
  }, [selectedAddOnsList.length]);

  useEffect(() => {
    setValue("complementoryEventTypeIds", selectedComplList);
  }, [selectedComplList.length]);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    getValues,
    setValue,
    watch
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
  };

  useEffect(() => {
    console.log(currentStep);
  }, [currentStep]);

  useEffect(() => {
    errors.error = "Initial Load";
  }, []);

  const currentFormValues = watch();

  const onSubmit = (data) => {
    console.log({ data });
    const payLoad = {
      eventGroupId: data?.serviceGroupId || 0,
      name: data?.name || "",
      duration: data?.duration || 0,
      description: data?.description || "",
      displayName: data?.name || "",
      orgClientId: 1,
      isActive: 1,
      createdBy: 1,
      modifiedBy: null,
      eventServiceType: data?.serviceType || "REGULAR",
      remarks: "Good",
      instructions: data?.instructions || "",
      eventCategory: null,
      eventSubCategory: null,
      evetClassification: null,
      eventCode: "MT",
      prepTime: data?.prepTime || 0,
      cleanupTime: data?.cleanUpTime || 0,
      basePrice: data?.basePrice || 0,
      minClient: 1,
      maxClient: 1,
      isPricingByLocation: true,
      addOnEventTypeIds: data?.addOnEventTypeIds,
      complementoryEventTypeIds: data?.complementoryEventTypeIds
    };

    //console.log({payLoad});
    setLoading(true);
    dispatch(createServiceDetails(payLoad))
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
    setSelectedAddOnsList(data);
    dispatch(addServicesData(data));
  };

  const saveComplData = (data) => {
    setSelectedComplList(data);
    dispatch(addServicesData(data));
  };

  const saveCompleData = (data) => {
    setValue("complementaryServices", data);
    setSelectedComplList(data);
    dispatch(addServicesData(data));
  };

  const onSubmitCallBack = (proceed) => {
    formRef.current.requestSubmit();
    isEmpty(errors) && typeof proceed === "function" && proceed();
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
              Create Add ons for `{currentFormValues?.name}`
            </Typography>
            <Divider sx={{ mt: 4, mb: 4 }}></Divider>
            <GroupwiseCheckbox
              saveCheckBoxData={saveAddOnsData}
              type="all"
              currentDataID={3}
              selectedDataIDs={selectedAddOnsList}
              setSelectedAddOnsList={setSelectedAddOnsList}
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
            Create Complimentary Service for `{currentFormValues?.name}`
          </Typography>
          <Divider sx={{ mt: 4, mb: 4 }}></Divider>
          <GroupwiseCheckbox
            saveCheckBoxData={saveComplData}
            type="all"
            currentDataID={3}
            selectedDataIDs={selectedComplList}
            editable={false}
            setSelectedAddOnsList={setSelectedComplList}
          />
        </Box>
      )
    },
    {
      stepCount: 3,
      caption: locales[language].SERVICE_DETAILS_SUMMARY,
      renderComponent: (
        <Box sx={{ margin: "0 32px 0 56px" }}>
          <AddNewServiceSummary
            getValues={getValues}
            selectedAddOnsList={selectedAddOnsList}
            selectedComplList={selectedComplList}
          />
        </Box>
      )
    }
  ];
  const maxStepsCount = stepDefinations && stepDefinations?.length - 1;
  console.log(currentStep === maxStepsCount, currentStep, maxStepsCount);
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
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <form onSubmit={currentStep === maxStepsCount ? handleSubmit(onSubmit) : handleSubmit(void 0)} ref={formRef}>
            <Stepper
              stepDefinations={stepDefinations}
              handleClose={handleClose}
              showBackButton={true}
              submitButtonText={locales[language].CREATE_SERVICE}
              submitButtonCallBack={onSubmitCallBack}
              setCurrentStepInParent={setCurrentStep}
            />
          </form>
        </Container>
      </Dialog>
    </>
  );
};

export default AddNewServiceDialog;
