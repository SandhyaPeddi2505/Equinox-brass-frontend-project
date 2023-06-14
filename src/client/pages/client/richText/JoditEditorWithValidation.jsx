import React from 'react';
import { useController } from 'react-hook-form';
import JoditEditor from 'jodit-react';

const JoditEditorWithValidation = ({ name, control, rules, ...rest }) => {
  const {
    field: { ref, value, onChange, onBlur },
    fieldState: { error },
  } = useController({
    name,
    control,
    rules,
  });

  return (
    <div>
      <JoditEditor
        {...rest}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        ref={ref}
      />
      {error && <span>{error.message}</span>}
    </div>
  );
};

export default JoditEditorWithValidation;