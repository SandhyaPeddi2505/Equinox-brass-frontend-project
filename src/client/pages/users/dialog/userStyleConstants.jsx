const UserStyles = () => {
    const borderColor = (theme) => theme.palette.button.main;
    const bgcolor = (theme) => theme.palette.button.contrastText;
    const color = (theme) => theme.palette.button.main;
    const backgroundColor = (theme) => theme.palette.primary.contrastText;
    const paddingRight8Px = { paddingRight: "8px" }
    const fontBold = { fontWeight: "bold" }

    const borderBottomStyle07Solid = { 
        borderBottom: "0.7px solid rgba(0, 0, 0, 0.2)"
    }

    const locationHeader = {
        color: (theme) => theme.palette.header.contrastText,
        borderBottom: borderBottomStyle07Solid,
        fontWeight: "bold",
        paddingLeft: "24px"
    };

    const userLocationListItems = {
        borderColor,
        bgcolor,
        color
    }

    const flexEnd = {
        alignContent: "flex-end"
    }

    const backGroundColorTheme = { 
        backgroundColor
    }

    const addNewButton = {
        borderColor,
        borderRadius: "4px",
        bgcolor,
        color,
        borderWidth: "1px",
        width: "100%"
    }

    const userDialogPaper = { 
        padding: "24px", 
        height: "100%", 
        backgroundColor
    }

    const locationsMetaData = {
        display: "flex", 
        marginBottom: "12px"
    }

    const userDetailsHeader = {
        display: "flex",
        justifyContent: "space-between",
        backgroundColor
    }

    const profileImageStyle = {
        width: "55px",  
        marginRight: "12px"
    }

    const userHeaderBoxContent = {
        display: "flex", 
        justifyContent: "space-between"
    }

    return {
        locationHeader,
        userLocationListItems,
        borderBottomStyle07Solid,
        flexEnd,
        backGroundColorTheme,
        addNewButton,
        userDialogPaper,
        locationsMetaData,
        paddingRight8Px,
        fontBold,
        userDetailsHeader,
        profileImageStyle,
        userHeaderBoxContent
    }
}

export default UserStyles;