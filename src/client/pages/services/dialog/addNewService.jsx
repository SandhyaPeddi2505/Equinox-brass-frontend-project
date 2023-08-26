import { Box, Container, Dialog, Divider, FormControlLabel, IconButton, Typography } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import AddNewServiceForm from "@pages/services/main/AddNewServiceForm";
import AddNewServiceSummary from "@pages/services/main/AddNewServiceSummary";
import GroupwiseCheckbox from "./serviceListCheckBox/groupwiseCheckbox";
import CloseIcon from "@mui/icons-material/Close";
import { SERVICE_TYPES, serviceConstant } from "@config/app-config";
import ServiceStyles from "../ServicesStyleConstants";
import Stepper from "@components/stepper";
import { find as _find } from "lodash";
import { addServicesData, setServiceCurrentState } from "@redux/slices/services.slice";
import { createServiceDetails } from "@redux/slices/serviceDetails";
import { getCachedUser } from "@config/msal-auth";
import { getServiceGroups } from "@redux/slices/serviceGroup";
import { locales } from "@translations";
import { showSnackBar } from "@redux/slices/global";
import { useForm } from "react-hook-form";

const AddNewServiceDialog = ({
  open,
  handleClose,
  serviceGroup,
  selectedGroupId,
  setRefreshParent,
  setNewlyAddedServiceId,
  setRecodeAddedSuccessfully,
  setNewRecordDetails,
  isAddOn,
  setIsAddOn,
  selectedServiceId,
  setSelectedGroupId,
  setGroupData,
  setIsLoading,
  setRefreshServiceGroup,
  setDataForGroupDetails,
  subServiceGroupCheckbox,
  setSubServiceGroupCheckbox,
  isSubService
}) => {
  const formRef = useRef();
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const dispatch = useDispatch();
  const [isLoading, setLoading] = useState(false);
  const [selectedAddOnsList, setSelectedAddOnsList] = useState([]);
  const [selectedComplList, setSelectedComplList] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [groupId, setGroupId] = useState();
  const [groupName, setGroupName] = useState("");

  useEffect(() => {
    setIsAddOn(isAddOn);
    setSelectedAddOnsList([]);
    setSelectedComplList([]);
    setGroupName("");
  }, []);

  useEffect(() => {
    if (selectedGroupId) {
      setGroupId(selectedGroupId);
      const selecttedGroup = _find(serviceGroup, { serviceGroupId: selectedGroupId });
      setGroupName(selecttedGroup?.serviceGroupName);
    }
  }, [selectedGroupId]);

  useEffect(() => {
    serviceGroup?.map((item) => {
      if (item?.serviceGroupId === groupId) {
        setGroupName(item?.serviceGroupName);
      }
    });
  }, [groupId]);

  // WHEN ADD ON SERVICES CHECKBOX SELECTED, REMOVE ALL CURRENTLY SELECTED ADD/COMPL SERVICES IDS
  useEffect(() => {
    setSelectedAddOnsList([]);
    setSelectedComplList([]);
  }, [isAddOn]);

  useEffect(() => {
    setValue("addOnEventTypeIds", selectedAddOnsList);
  }, [selectedAddOnsList.length]);

  useEffect(() => {
    setValue("complementoryEventTypeIds", selectedComplList);
  }, [selectedComplList.length]);

  const serviceGroups = () => {
    dispatch(getServiceGroups())
      .then((resp) => {
        setGroupData(resp?.payload?.data);
        setIsLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setIsLoading(false);
      });
  };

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
      // name: "",
      // serviceGroupId: groupId,
      // description: "",
      // serviceType: false,
      // basePrice: null,
      // serviceCode: "",
      // isPricingByLocation: null,
      // duration: null,
      // preparationTime: null,
      // cleanUpTime: null,
      // instructions: "",
      // locationDefault: null,
      // addOns: null,
      // complementaryServices: null,
      // eventCode: null

      // AK55
      name: "Service Ak",
      serviceGroupId: groupId,
      description: "zService Desc",
      serviceType: false,
      basePrice: 10,
      serviceCode: "AK55",
      isPricingByLocation: null,
      duration: 20,
      preparationTime: 20,
      cleanUpTime: 10,
      instructions: "Some",
      locationDefault: null,
      addOns: null,
      complementaryServices: null,
      eventCode: "Ak55"
    }
  });

  useEffect(() => {
    clearErrors();
  }, [currentStep]);

  const currentFormValues = watch();
  const onSubmit = (data) => {
    const createdBy = getCachedUser().username;
    const payLoad = {
      eventGroupId: data?.serviceGroupId || 0,
      parentServiceId: selectedServiceId || 0,
      name: data?.name || "",
      duration: !subServiceGroupCheckbox ? data?.duration : 0,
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
      eventCode: data?.eventCode,
      prepTime: data?.preparationTime || 0,
      cleanupTime: data?.cleanUpTime || 0,
      basePrice: data?.basePrice || 0,
      minClient: 1,
      maxClient: 1,
      isPricingByLocation: true,
      addOnEventTypeIds: isAddOn ? [] : data?.addOnEventTypeIds,
      complementoryEventTypeIds: isAddOn ? [] : data?.complementoryEventTypeIds,
      isServiceGroup: subServiceGroupCheckbox
    };

    /* commenting as per Brass-1049
    if (
      !subServiceGroupCheckbox &&
      parseFloat(payLoad.duration) < 15 &&
      payLoad?.eventServiceType === SERVICE_TYPES.REGULAR
    ) {
      dispatch(
        showSnackBar({
          open: true,
          message: locales[language].DURATION_TIME,
          type: "error"
        })
      );
      return;
    } */

    setLoading(true);
    setIsLoading(true);
    dispatch(createServiceDetails(payLoad))
      .unwrap()
      .then((resp) => {
        setNewlyAddedServiceId(resp?.data?.id || 0);
        setNewRecordDetails(resp?.data);
        serviceGroups();
        setSelectedGroupId(data?.serviceGroupId);
        dispatch(setServiceCurrentState({ state: "service.mapped", data: {} }));
        reset();
        setLoading(false);
        setRefreshParent(true);
        handleClose();
        setRecodeAddedSuccessfully(true);
        setGroupId(0);
        setGroupName("");
        setRefreshServiceGroup(true);
        setSelectedAddOnsList([]);
        setSelectedComplList([]);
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
        setRefreshParent(false);
        setLoading(false);
        setIsLoading(false);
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

  const step_0 = {
    stepCount: 0,
    caption: locales[language].CREATE_SERVICE,
    renderComponent: (
      <Box sx={{ margin: "0 32px 0 56px", minHeight: "65vh" }}>
        <AddNewServiceForm
          selectedGroupId={selectedGroupId}
          serviceGroup={serviceGroup}
          handleClose={handleClose}
          setLoading={setLoading}
          control={control}
          errors={errors}
          register={register}
          isAddOn={isAddOn}
          setIsAddOn={setIsAddOn}
          groupId={groupId}
          setGroupId={setGroupId}
          subServiceGroupCheckbox={subServiceGroupCheckbox}
          setSubServiceGroupCheckbox={setSubServiceGroupCheckbox}
          showSwitchBtn={!isSubService}
        />
      </Box>
    )
  };

  const step_1 = {
    stepCount: 1,
    caption: locales[language].ADD.concat("-", locales[language].ONS),
    renderComponent: (
      <>
        <Box sx={{ margin: "0 32px 0 56px", minHeight: "65vh" }}>
          <Box sx={ServiceStyles().createServiceHeaderBox}>
            <Typography sx={ServiceStyles().createServiceTitle}>
              {locales[language].CREATE_ADD_ONS_FOR} '{currentFormValues?.name}'
            </Typography>
            <IconButton onClick={handleClose} aria-label="close" sx={ServiceStyles().createServiceIconClose}>
              <CloseIcon sx={ServiceStyles().createServiceClose} />
            </IconButton>
          </Box>
          <Divider sx={ServiceStyles().createServiceDivider}></Divider>

          <GroupwiseCheckbox
            saveCheckBoxData={saveAddOnsData}
            type={SERVICE_TYPES.ADDONS}
            setSelectedAddOnsList={setSelectedAddOnsList}
            addOnComplCheckedItems={selectedAddOnsList}
            checkedItems={selectedAddOnsList}
            alterSelectedTabIds={selectedComplList}
          />
        </Box>
      </>
    )
  };

  const step_2 = {
    stepCount: 2,
    caption: locales[language].COMPLIMENTARY.concat(" ", locales[language].SERVICE),
    renderComponent: (
      <Box sx={{ margin: "0 32px 0 56px", minHeight: "65vh" }}>
        <Box sx={ServiceStyles().createServiceHeaderBox}>
          <Typography sx={ServiceStyles().createServiceTitle}>
            {locales[language].CREATE_COMPLIMENTARY_SERVICE} '{currentFormValues?.name}'
          </Typography>
          <IconButton onClick={handleClose} aria-label="close" sx={ServiceStyles().createServiceIconClose}>
            <CloseIcon sx={ServiceStyles().createServiceClose} />
          </IconButton>
        </Box>
        <Divider sx={ServiceStyles().createServiceDivider}></Divider>
        <GroupwiseCheckbox
          saveCheckBoxData={saveComplData}
          type={SERVICE_TYPES.ADDONS}
          addOnComplCheckedItems={selectedComplList}
          setSelectedAddOnsList={setSelectedComplList}
          alterSelectedTabIds={selectedAddOnsList}
        />
      </Box>
    )
  };

  const step_3 = {
    stepCount: 3,
    caption: locales[language].SERVICE_DETAILS_SUMMARY,
    renderComponent: (
      <Box sx={{ margin: "0 32px 0 56px", minHeight: "67vh" }}>
        <AddNewServiceSummary
          getValues={getValues}
          handleClose={handleClose}
          selectedAddOnsList={selectedAddOnsList}
          selectedComplList={selectedComplList}
          isAddOn={isAddOn}
          groupName={groupName}
        />
      </Box>
    )
  };

  const stepDefinations = isAddOn ? [step_0, step_3] : [step_0, step_1, step_2, step_3];
  const stepDefinationsServiceGroup = [step_0];
  const maxStepsCount = subServiceGroupCheckbox
    ? stepDefinationsServiceGroup?.length - 1
    : stepDefinations && stepDefinations?.length - 1;

  async function validateFields(proceed) {
    const fieldsToBeValidated = [
      "serviceGroupId",
      "name",
      "description",
      "basePrice",
      "preparationTime",
      "duration",
      "cleanUpTime",
      "instructions",
      "eventCode"
    ];
    const fieldsToBeValidatedForGroup = ["serviceGroupId", "name"];
    const result = await trigger(subServiceGroupCheckbox ? fieldsToBeValidatedForGroup : fieldsToBeValidated);
    if (result) {
      if (currentStep < maxStepsCount) {
        typeof proceed === "function" && proceed();
      } else {
        formRef.current.requestSubmit();
      }
    }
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
        fullWidth
      >
        <Container fixed sx={{ backgroundColor: (theme) => theme.palette.primary.contrastText }}>
          <form onSubmit={handleSubmit(onSubmit)} ref={formRef}>
            <Stepper
              stepDefinations={subServiceGroupCheckbox ? stepDefinationsServiceGroup : stepDefinations}
              showBackButton={true}
              submitButtonText={locales[language].CREATE_SERVICE}
              submitButtonCallBack={onSubmitCallBack}
              setCurrentStepInParent={setCurrentStep}
              isLoading={isLoading}
              setSubServiceGroupCheckbox={setSubServiceGroupCheckbox}
            />
          </form>
        </Container>
      </Dialog>
    </>
  );
};

export default AddNewServiceDialog;
