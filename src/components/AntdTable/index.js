import { Table } from "antd";

const Index = (props) => {
  return (
    <Table
      dataSource={props?.data}
      columns={props?.columns}
      size="small"
      loading={props?.loading ? true : false}
      onRow={(record, rowIndex) => {
        return {
          onClick: (event) => {},
        };
      }}
    />
  );
};

export default Index;
