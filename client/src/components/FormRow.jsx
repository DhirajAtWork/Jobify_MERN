const FormRow = ({ type, name, labelText,onChange,defaultValue = "" }) => {
  return (
    <div className="form-row">
      <label htmlFor={name} className="form-label">
        {labelText || name}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        className="form-input"
        defaultValue={defaultValue}
        onChange={onChange || null}
        required
      />
    </div>
  );
};

export default FormRow;