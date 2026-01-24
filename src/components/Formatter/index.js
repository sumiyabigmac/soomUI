import { Tooltip, Tag, Button, Image } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const Index = ({ type, value, row, onClick }) => {
  const getPrices = () => {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          height: "100%",
        }}
      >
        <span>{`${new Intl.NumberFormat().format(value || 0)}₮`}</span>
      </div>
    );
  };

  const formaters = {
    images: value && Array.isArray(value) && value.length > 0 ? (
      <div className="flex items-center">
        <Image.PreviewGroup>
          <Image
            src={value[0]}
            alt="product"
            className="w-12 h-12 rounded-md object-cover cursor-pointer"
            style={{ objectFit: 'cover' }}
          />
          {value.length > 1 && value.slice(1).map((img, index) => (
            <Image
              key={index}
              src={img}
              style={{ display: 'none' }}
            />
          ))}
        </Image.PreviewGroup>
        {value.length > 1 && (
          <span className="ml-1 text-xs text-gray-500">+{value.length - 1}</span>
        )}
      </div>
    ) : null,
    img: (
      <div className="flex items-center justify-center">
        <Tooltip
          color="white"
          title={() => (value ? <img src={value} alt="type" /> : null)}
        >
          <img
            src={value}
            alt={type}
            className="w-7 h-7 rounded-md object-cover cursor-pointer"
          // onError={({ currentTarget }) => (currentTarget.src = noImage)}
          />
        </Tooltip>
      </div>
    ),
    price: getPrices(),
    date: value ? (
      <span className="w-full text-center block">
        {dayjs(value)?.format("YYYY-MM-DD")}
      </span>
    ) : null,
    percent: (
      <span className="w-full text-center block">
        {value}%
      </span>
    ),
    datetime: value ? (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        <span className="text-center">
          {dayjs(value)?.format("YYYY-MM-DD HH:mm:ss")}
        </span>
      </div>
    ) : null,
    isverified: value ? (
      <Tag color="success">Баталгаажсан</Tag>
    ) : (
      <Tag color="error">Баталгаажаагүй</Tag>
    ),
    isenable: (
      <div>
        {value === 1 ? (
          <Tag color="success">Идэвхтэй</Tag>
        ) : (
          <Tag color="error">Идэвхгүй</Tag>
        )}
      </div>
    ),
    clickEdit: (
      <Button
        icon={<EditOutlined />}
        onClick={() => onClick?.(row)}
      />
    ),
    delete: (
      <Button
        icon={<DeleteOutlined />}
        onClick={() => onClick?.(row)}
      />
    )
  };
  return formaters[type] || value;
};

export default Index;
