function FormInput({label, name, value, onChange}) {
  return (
    <div>
      <label className="form-label">{label}</label>
      <input
        className="form-input"
        type="number"
        name={name}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
