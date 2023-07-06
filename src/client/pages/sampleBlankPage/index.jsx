import React, { lazy } from "react";

import { Button } from "@mui/material";

const BodyHeader = lazy(() => import("@components/layout/header/bodyHeader"));

const SampleBlankPage = () => {
  return (
    <>
      <BodyHeader heading="Sample Blank Page">
        <Button variant="contained" size="large">
          Action
        </Button>
      </BodyHeader>
    </>
  );
};

export default SampleBlankPage;
