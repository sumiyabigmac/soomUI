import { Input, InputNumber, Select, DatePicker, Switch } from "antd";

const CInput = ({
  type = "text",
  placeholder,
  value,
  onChange,
  options = [],
  min,
  max,
  rows = 4,
  className,
  disabled = false,
  allowClear = true,
  showSearch = false,
  mode,
  format = "YYYY-MM-DD",
  checkedChildren,
  unCheckedChildren,
  prefix,
  suffix,
  maxLength,
  ...rest
}) => {
  const getNumberConfig = () => {
    switch (type) {
      case "price":
        return {
          min: min ?? 0,
          formatter: (value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','),
          parser: (value) => value.replace(/,/g, ''),
          placeholder: placeholder || "Үнэ",
        };
      case "percent":
        return {
          min: min ?? 0,
          max: max ?? 100,
          formatter: (value) => `${value}`,
          parser: (value) => value.replace('%', ''),
          placeholder: placeholder || "Хувиар",
        };
      case "number":
        return {
          min: min,
          max: max,
          placeholder: placeholder || "Тоо",
        };
      default:
        return {};
    }
  };

  const inputTypes = {
    text: (
      <Input
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className}
        disabled={disabled}
        allowClear={allowClear}
        prefix={prefix}
        suffix={suffix}
        maxLength={maxLength}
        {...rest}
      />
    ),
    textarea: (
      <Input.TextArea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className}
        disabled={disabled}
        allowClear={allowClear}
        rows={rows}
        maxLength={maxLength}
        {...rest}
      />
    ),
    number: (
      <InputNumber
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className || "w-full"}
        disabled={disabled}
        {...getNumberConfig()}
        {...rest}
      />
    ),
    price: (
      <InputNumber
        value={value}
        onChange={onChange}
        className={className || "w-full"}
        disabled={disabled}
        {...getNumberConfig()}
        {...rest}
      />
    ),
    percent: (
      <InputNumber
        value={value}
        onChange={onChange}
        className={className || "w-full"}
        disabled={disabled}
        {...getNumberConfig()}
        {...rest}
      />
    ),
    select: (
      <Select
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className}
        disabled={disabled}
        allowClear={allowClear}
        showSearch={showSearch}
        mode={mode}
        options={options}
        optionFilterProp="label"
        {...rest}
      />
    ),
    date: (
      <DatePicker
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className || "w-full"}
        disabled={disabled}
        allowClear={allowClear}
        format={format}
        {...rest}
      />
    ),
    switch: (
      <Switch
        checked={value}
        onChange={onChange}
        disabled={disabled}
        checkedChildren={checkedChildren}
        unCheckedChildren={unCheckedChildren}
        {...rest}
      />
    ),
  };

  return inputTypes[type] || inputTypes.text;
};

export default CInput;