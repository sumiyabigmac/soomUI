import { Form, Input, Button, Select, InputNumber, DatePicker } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { CONTROL_TYPE } from "../../utils/enums";
import { useState } from "react";
import dayjs from "dayjs";
const Index = (props) => {
  const { TextArea } = Input;
  const handleSearch = (values) => {
    if (props?.handleSearch) props?.handleSearch(values);
  };

  const chooseControl = ({ type, placeholder, options, defaultValue, ...rest }) => {
    switch (type) {
      case CONTROL_TYPE.input:
        return (
          <div className="w-36">
            <Input
              placeholder={placeholder}
              {...rest}
            />
          </div>
        )
      case CONTROL_TYPE.select:
        return (
          <div className="w-36">
            <Select
              placeholder={placeholder}
              options={options}
              {...rest}
            />
          </div>
        );
      case CONTROL_TYPE.date:
        return (
          <div className="w-36">
            <DatePicker
              placeholder={placeholder}
              style={{ width: '100%' }}
              defaultValue={defaultValue}
              {...rest}
            />
          </div>
        );
      case CONTROL_TYPE.textarea:
        return (
          <div className="w-36">
            <TextArea
              placeholder={placeholder}
              rows={4}
              {...rest}
            />
          </div>
        );
      case CONTROL_TYPE.number:
        return (
          <div className="w-36">
            <InputNumber
              placeholder={placeholder}
              style={{ width: '100%' }}
              {...rest}
            />
          </div>
        );
      default:
        return <Input placeholder={placeholder} {...rest} />;
    }
  };

  const renderItems = () => {
    let tmp = props?.controls?.map((item, i) => {
      return <Form.Item name={item.name}>{chooseControl(item)}</Form.Item>;
    });

    return tmp;
  };

  return (
    <div className="mb-4">
      <Form
        form={props?.form}
        onFinish={handleSearch}
        layout="inline"
        className="flex flex-wrap"
      >
        {renderItems()}
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            icon={<SearchOutlined />}
            loading={props?.loading ? true : false}
          >
            Хайх
          </Button>
        </Form.Item>
        {props?.handleNew && (
          <Form.Item className="ml-auto">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={props?.handleNew}
            >
              {props?.newButtonText || "Нэмэх"}
            </Button>
          </Form.Item>
        )}
      </Form>
    </div>
  );
};

export default Index;
