import { Box, Container, Dialog, Divider, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AddNewServiceForm from "@pages/services/main/AddNewServiceForm";
import AddNewServiceSummary from "@pages/services/main/AddNewServiceSummary";
import GroupwiseCheckbox from "./serviceListCheckBox/groupwiseCheckbox";
import { SERVICE_TYPES } from "@config/app-config";
import ServiceStyles from "../ServicesStyleConstants";
import Stepper from "@components/stepper";
import { addServicesData } from "@redux/slices/services.slice";
import { createServiceDetails } from "@redux/slices/serviceDetails";
import { getCachedUser } from "@config/msal-auth";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";

const AddNewServiceDialog = ({ open, handleClose, serviceGroup, setRefreshParent, setNewlyAddedServiceId, setRecodeAddedSuccessfully, setNewRecordDetails }) => {
  const formRef = useRef();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = new useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [selectedAddOnsList, setSelectedAddOnsList] = useState([]);
  const [selectedComplList, setSelectedComplList] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [isAddOn, setIsAddOn] = useState(false);

  useEffect(() => {
    setValue("addOnEventTypeIds", selectedAddOnsList);
  }, [selectedAddOnsList.length]);

  useEffect(() => {
    setValue("complementoryEventTypeIds", selectedComplList);
  }, [selectedComplList.length]);

  useEffect(() => { }, [isAddOn])

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
    getValues,
    setValue,
    watch,
    trigger,
    clearErrors
  } = useForm({
    defaultValues: {
      name: "",
      serviceGroupId: "",
      description: "",
      serviceType: false,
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
    clearErrors();
  }, [currentStep]);

  const currentFormValues = watch();

  const onSubmit = (data) => {
    const createdBy = getCachedUser().username;
    const payLoad = {
      eventGroupId: data?.serviceGroupId || 0,
      name: data?.name || "",
      duration: data?.duration || 0,
      description: data?.description || "",
      displayName: data?.name || "",
      orgClientId: 1,
      isActive: 1,
      createdBy,
      modifiedBy: null,
      eventServiceType: data?.serviceType ? SERVICE_TYPES.ADDONS : SERVICE_TYPES.REGULAR,
      remarks: "",
      instructions: data?.instructions || "",
      eventCategory: null,
      eventSubCategory: null,
      evetClassification: null,
      eventCode: "MT",
      prepTime: data?.preparationTime || 0,
      cleanupTime: data?.cleanUpTime || 0,
      basePrice: data?.basePrice || 0,
      minClient: 1,
      maxClient: 1,
      isPricingByLocation: true,
      addOnEventTypeIds: data?.addOnEventTypeIds,
      complementoryEventTypeIds: data?.complementoryEventTypeIds
    };

    const totalServiceTime =
      parseFloat(payLoad.duration) + parseFloat(payLoad.prepTime) + parseFloat(payLoad.cleanupTime);
    if (totalServiceTime < 30) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].TOTAL_SERVICE_TIME,
          type: "error"
        })
      );
      return;
    }

    setLoading(true);
    dispatch(createServiceDetails(payLoad))
      .unwrap()
      .then((resp) => {
        setNewlyAddedServiceId(resp?.data?.id || 0);
        setNewRecordDetails(resp?.data);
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
        setRefreshParent(true)
        handleClose();
        setRecodeAddedSuccessfully(true)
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
        setRefreshParent(false)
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

  const step_0 = {
    stepCount: 0,
    caption: locales[language].CREATE_SERVICE,
    renderComponent: (
      <Box sx={{ margin: "0 32px 0 56px" }}>
        <AddNewServiceForm
          serviceGroup={serviceGroup}
          setLoading={setLoading}
          control={control}
          errors={errors}
          register={register}
          isAddOn={isAddOn}
          setIsAddOn={setIsAddOn}
        />
      </Box>
    )
  };

  const step_1 = {
    stepCount: 1,
    caption: locales[language].ADD.concat("-", locales[language].ONS),
    renderComponent: (
      <>
        <Box sx={{ margin: "0 32px 0 56px" }}>
          <Typography sx={{ fontWeight: "700", fontSize: "14px", color: "#44455D", marginBottom: "8px" }}>
            Create Add ons for '{currentFormValues?.name}'
          </Typography>
          <GroupwiseCheckbox
            saveCheckBoxData={saveAddOnsData}
            type="ADDON"
            setSelectedAddOnsList={setSelectedAddOnsList}
          />
        </Box>
      </>
    )
  }

  const step_2 = {
    stepCount: 2,
    caption: locales[language].COMPLIMENTARY.concat(" ", locales[language].SERVICE),
    renderComponent: (
      <Box sx={{ margin: "0 32px 0 56px" }}>
        <Typography sx={{ fontWeight: "700", fontSize: "14px", color: "#44455D", marginBottom: "8px" }}>
          Create Complimentary Service for '{currentFormValues?.name}'
        </Typography>
        <Divider sx={{ mt: 4, mb: 4 }}></Divider>
        <GroupwiseCheckbox
          saveCheckBoxData={saveComplData}
          type="REGULAR"
          setSelectedAddOnsList={setSelectedComplList}
        />
      </Box>
    )
  }

  const step_3 = {
    stepCount: 3,
    caption: locales[language].SERVICE_DETAILS_SUMMARY,
    renderComponent: (
      <Box sx={{ margin: "0 32px 0 56px" }}>
        GGGG
        <AddNewServiceSummary
          getValues={getValues}
          selectedAddOnsList={selectedAddOnsList}
          selectedComplList={selectedComplList}
        />
      </Box>
    )
  }

  const stepDefinations = isAddOn ? [step_0, step_3] : [step_0, step_1, step_2, step_3];
  const maxStepsCount = stepDefinations && stepDefinations?.length - 1;
  async function validateFields(proceed) {
    const fieldsToBeValidated = ["serviceGroupId","name","description","basePrice","preparationTime","duration","cleanUpTime","instructions"]
    const result = await trigger(fieldsToBeValidated);
    if(result) {
      console.log(currentStep, maxStepsCount);
      if(currentStep < maxStepsCount) {
        typeof proceed === "function" && proceed()
      }
      else {
        formRef.current.requestSubmit();
      }
    }
    console.log("🚀 ~ file: addNewService.jsx:198 ~ result:", result)
    // const result = await trigger("lastName", { shouldFocus: true }); allowed to focus input
  }

  const onSubmitCallBack = (proceed) => {
    validateFields(proceed);
  };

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
          <form onSubmit={handleSubmit(onSubmit)} ref={formRef}>
            <Stepper
              stepDefinations={stepDefinations}
              handleClose={handleClose}
              showBackButton={true}
              submitButtonText={locales[language].CREATE_SERVICE}
              submitButtonCallBack={onSubmitCallBack}
              setCurrentStepInParent={setCurrentStep}
              isLoading={isLoading}
            />
          </form>
        </Container>
      </Dialog>
    </>
  );
};

export default AddNewServiceDialog;
