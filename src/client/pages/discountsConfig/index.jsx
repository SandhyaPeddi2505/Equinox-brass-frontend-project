import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Grid, TextField, Button, FormControlLabel, Switch, MenuItem, Typography, IconButton  } from '@mui/material';
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useForm, Controller } from "react-hook-form";
import { DISCOUNT_VALIDATION } from "@config/app-config";
import { getDiscountLink } from "@config/api-config";
import { getLinkTypes, generateDiscountLink, getMaxUse } from "@redux/slices/discountConfig.slice";
import { showSnackBar } from "@redux/slices/global";
import { locales } from "@translations";
import { styleData } from "./disountStyles";
import Backdrop from "@components/loader";
import { convertDateToUTC } from "@utils/date";
import CommonStyleConstants from "../../../client/components/CommonStyleConstants";
import FileCopyIcon from '@mui/icons-material/FileCopy';
import moment from "moment";

const DiscountsConfig = () => {
  const globalReducer = useSelector((state) => state.globalReducer);
  const { language } = globalReducer;
  const navigations = useSelector((state) => state.navigationMenus);
  const createdBy = navigations?.data?.userId;
  const [active, setActive] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [discountMessageCount, setDiscountMessageCount] = useState(0);
  const [bannerMessageCount, setBannerMessageCount] = useState(0);
  const [generatedShortenedLink, setGeneratedShortenedLink] = useState();
  const [generatedLink, setGeneratedLink] = useState();
  let discountLink = getDiscountLink();
  
  const maxUseDropdownValues = ["Unlimited"];
  const [linkTypeOptions , setLinkTypeOptions] = useState([]);
  const [maxUseOptions , setMaxUseOptions] = useState([]);
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
    watch,
    setValue
  } = useForm({
    defaultValues: {
      mosoCode: "",
      promoCode: "",
      discountMessage: "",
      bannerMessage: "",
      maxUse: "",
      linkExpirationDate: null,
      linkTypeId: "",
      linkType: "",
      active: active,
    },
  });
  const dispatch = useDispatch();

  useEffect(() => {
    setLoading(true);
    dispatch(getLinkTypes())
      .unwrap()
      .then((response) => {
        if(response?.linkTypes.length > 0) {
          setLinkTypeOptions(response?.linkTypes);
        }
        setLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setLoading(false);
      });

      dispatch(getMaxUse())
      .unwrap()
      .then((response) => {
        if(response?.maxUses.length > 0) {
          setMaxUseOptions(response?.maxUses);
        }
        setLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setLoading(false);
      });
      


  },[]);

  const onSubmit = (data) => {
    setLoading(true);
    const payload = {
      mosoDiscountCode: data?.mosoCode,
      linkExpirationDate: convertDateToUTC(data?.linkExpirationDate),
      linkTypeId: data?.linkTypeId,
      linkType: data?.linkType,
      maxUseId: data?.maxUseId,
      maxUse: data?.maxUse,
      promoCode: data?.promoCode,
      name: data?.promoCode,  // setting this name to promoCode as they are needed in payload but not in form 
      description: data?.promoCode, // setting this description to promoCode as they are needed in payload but not in form
      discountMessage: data?.discountMessage,
      bannerMessage: data?.bannerMessage,
      createdBy,
    };
    dispatch(generateDiscountLink(payload))
      .unwrap()
      .then((response) => {
        if(response.discountToken){
          discountLink+=response?.discountToken;
          const shortenedLink = discountLink.length > 40 ? `${discountLink.slice(0, 80)}...` : discountLink;
          setGeneratedShortenedLink(shortenedLink);
          setGeneratedLink(discountLink);
          setActive(false);
          setDiscountMessageCount(0);
          setBannerMessageCount(0);
          reset();
        }else{
          dispatch(
            showSnackBar({
              open: true,
              message: locales[language].FAILED_GENERATE_DISCOUNT_link,
              type: "error"
            })
          );
        }
        setLoading(false);
      })
      .catch((err) => {
        dispatch(
          showSnackBar({
            open: true,
            message: err.message,
            type: "error"
          })
        );
        setLoading(false);
      });
  };
  useEffect(() => {
    const selectedLinkType = watch("linkType");
    const selectedOption = linkTypeOptions.find(option => option.linkType === selectedLinkType);
    if (selectedOption) {
      setValue("linkTypeId", selectedOption.linkTypeId);
      setValue("linkType", selectedOption.linkType);
    }
  }, [watch("linkType")]);

  useEffect(() => {
    const selectedLinkType = watch("maxUse");
    const selectedOption = maxUseOptions.find(option => option.maxUse === selectedLinkType);
    if (selectedOption) {
      setValue("maxUseId", selectedOption.maxUseId);
      setValue("maxUse", selectedOption.maxUse);
    }
  }, [watch("maxUse")]);
  const validateLinkExpirationDate = (value) => {
    const today = moment().startOf('day');
    const tomorrow = moment().add(1, 'day').startOf('day');
    const twoMonthsFromTomorrow = moment().add(2, 'months').startOf('day');
    if (!value || moment(value).isBefore(tomorrow) || moment(value).isAfter(twoMonthsFromTomorrow)) {
      return locales[language].VALIDATION_MSG_LINK_EXPIRATION;
    }
    return true;
  };
  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    dispatch(
      showSnackBar({
        open: true,
        message: locales[language].GENERATED_LINK_COPIED,
        type: "success"
      })
    );
  };
  return !isLoading ? (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2} xs={8} sx={styleData.mainGrid}>
        <Grid container spacing={2} sx={styleData.gridRow}>
          <Grid item xs={12} md={4}>
            <Controller
              name="mosoCode"
              control={control}
              rules={{
                required: DISCOUNT_VALIDATION.mosoCodeRequired,
                minLength: { value: 4, message: DISCOUNT_VALIDATION.mosoCodeMinLength },
                maxLength: { value: 30, message: DISCOUNT_VALIDATION.mosoCodeMaxLength }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label={locales[language].MOSO_CODE}
                  error={!!errors.mosoCode}
                  helperText={errors.mosoCode ? errors.mosoCode.message : null}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="active"
              control={control}
              rules={{
                required: DISCOUNT_VALIDATION.discountActiveRequired
              }}
              render={({ field }) => (
                <FormControlLabel
                  control={<Switch {...field} checked={field.value} onChange={field.onChange} />}
                  label={locales[language].ACTIVE}
                />
              )}
            />
            <br/>
            {errors.active && (
              <Typography sx={styleData.activeValidationMessage}>{errors.active.message}</Typography>
            )}
          </Grid>
        </Grid>
        <Grid container spacing={2} sx={styleData.gridRow}>
          <Grid item xs={12} md={4}>
            <Controller
              name="promoCode"
              control={control}
              rules={{
                required: DISCOUNT_VALIDATION.promoCoderequired,
                minLength: { value: 4, message: DISCOUNT_VALIDATION.promoCodeMinLength },
                maxLength: { value: 30, message: DISCOUNT_VALIDATION.promoCodeMaxLength }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label={locales[language].PROMO_CODE}
                  error={!!errors.promoCode}
                  helperText={errors.promoCode ? errors.promoCode.message : null}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="discountMessage"
              control={control}
              rules={{
                required: DISCOUNT_VALIDATION.discountMessageRequired,
                minLength: { value: 4, message: DISCOUNT_VALIDATION.discountMessageMinLength},
                maxLength: { value: 100, message: DISCOUNT_VALIDATION.discountMessageMaxLength }
              }}
              render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label={locales[language].DISCOUNT_MESSAGE}
                    error={!!errors.discountMessage}
                    helperText={errors.discountMessage ? errors.discountMessage.message : null}
                    multiline
                    inputProps={{ maxLength: 100 }}
                    onChange={(e)=>{
                      field.onChange(e);
                      if(e.target.value.length <= 100) {
                        setDiscountMessageCount(e.target.value.length);
                      }
                    }}
                  />
              )}
            />
            <Typography  variant="body2" sx={styleData.textCounter}>{discountMessageCount} / 100</Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Controller
              name="bannerMessage"
              control={control}
              rules={{
                required: DISCOUNT_VALIDATION.bannerMessageRequired,
                minLength: { value: 4, message: DISCOUNT_VALIDATION.bannerMessageMinLength},
                maxLength: { value: 100, message: DISCOUNT_VALIDATION.bannerMessageMaxLength }
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label={locales[language].BANNER_MESSAGE}
                  error={!!errors.bannerMessage}
                  helperText={errors.bannerMessage ? errors.bannerMessage.message : null}
                  multiline
                  inputProps={{ maxLength: 100 }}
                  onChange={(e)=>{
                    field.onChange(e);
                    if(e.target.value.length <= 100) {
                      setBannerMessageCount(e.target.value.length);
                    }
                  }}
                />
              )}
            />
            <Typography  variant="body2" sx={styleData.textCounter}>{bannerMessageCount} / 100</Typography>
          </Grid>
        </Grid>
        <Grid container spacing={2} sx={styleData.gridRow}>
          <Grid item xs={12} md={4}>
            <Controller
              name="maxUse"
              control={control}
              rules={{ required: DISCOUNT_VALIDATION.maxUsesRequired }}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label={locales[language].MAX_USE}
                  error={!!errors.maxUse}
                >
                  {maxUseOptions.map((option) => (
                    <MenuItem key={option.maxUseId} value={option.maxUse}>
                    {option.maxUse}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} sx={styleData.gridRow}>
          <Grid item xs={12} md={4}>
          <Controller
              name="linkExpirationDate"
              control={control}
              rules={{
                required: DISCOUNT_VALIDATION.linkExpirationRequired,
                validate: validateLinkExpirationDate
              }}
              render={({ field }) => (
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    {...field}
                    fullWidth
                    label={locales[language].LINK_EXPIRATION_DATE}
                    value={field.value}
                    onChange={(date) => field.onChange(date)}
                    minDate={new Date()}
                    maxDate={new Date(new Date().setMonth(new Date().getMonth() + 2))}
                    renderInput={(params) => <TextField {...params} />}
                    error={!!errors.linkExpirationDate}
                    helperText={errors.linkExpirationDate ? errors.linkExpirationDate.message : null}
                    inputFormat="yyyy-MM-dd"
                  />
                </LocalizationProvider>
              )}
            />
            <br/>
            {errors.linkExpirationDate && (
              <Typography sx={styleData.linkExpirationDateValidation}>{errors.linkExpirationDate.message}</Typography>
            )}
          </Grid>
        </Grid>
        <Grid container spacing={2} sx={styleData.gridRow}>
          <Grid item xs={12} md={4}>
            <Controller
              name="linkType"
              control={control}
              rules={{ required: DISCOUNT_VALIDATION.linkTypeIsRequired }}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label={locales[language].LINK_TYPE}
                  error={!!errors.linkType}
                >
                  {linkTypeOptions.map((option) => (
                    <MenuItem key={option.linkTypeId} value={option.linkType}>
                    {option.linkType}
                  </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>
        </Grid>
        <Grid container spacing={2} sx={styleData.gridRow}>
          <Grid item xs={3}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={CommonStyleConstants().saveChangesButton}
            >
              {locales[language].GENERATE_LINK}
            </Button>
          </Grid>
        </Grid>
        {generatedLink && (
          <Grid item xs={12}>
            <div style={styleData.generateLinkDiv}>
              <Typography sx={styleData.shortenedLink}>{generatedShortenedLink}</Typography>
              <IconButton onClick={handleCopyToClipboard} sx={styleData.copyToClipboardIcon} size="small"><FileCopyIcon /></IconButton>
            </div>
          </Grid>
        )}
      </Grid>
    </form>
  ) : (
    <Backdrop open={isLoading} />
  );;
};

export default DiscountsConfig;
