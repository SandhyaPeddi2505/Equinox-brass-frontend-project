import "./index.scss";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import JoditEditor from "jodit-react";
import { locales } from "@translations";

const JEditor = ({ value, onChange }) => {
  const globalReducer = useSelector((state) => state.globalReducer);

  const { language } = globalReducer;

  const editorRef = useRef(value);
  const config = {
    cleanHTML: {
      fillEmptyParagraph: true
    },
    readonly: false, // all options from https://xdsoft.net/jodit/doc/,
    placeholder: locales[language].NOTES_ENTER,
    enter: "DIV",
    cleanHTML: {
      fillEmptyParagraph: false
    }
  };

  const changeHandler = (newContent) => {
    if (onChange) {
      editorRef.current.value = newContent;
      onChange(newContent);
      if (editorRef.current.selection) editorRef.current.selection.focus();
    }
  };

  useEffect(() => {
    if (value) {
      editorRef.current.value = value;
    }
  }, []);

  return useMemo(
    () => (
      <JoditEditor
        editorRef={(el) => (editorRef.current = el)}
        config={config}
        tabIndex={1} // tabIndex of textarea
        onChange={changeHandler}
      />
    ),
    []
  );
};

export default JEditor;
