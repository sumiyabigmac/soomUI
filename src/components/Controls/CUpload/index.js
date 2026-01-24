import { Upload, Button } from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";

const Index = ({
  type = "image",
  fileList = [],
  setFileList,
  messageApi,
  multiple = false,
  maxCount = null,
}) => {
  const config = {
    image: {
      accept: ".jpg,.jpeg,.png,.gif,.webp",
      listType: "picture-card",
      errorMessage: "Зөвхөн зураг файл оруулна уу! (JPG, PNG, GIF, WEBP)",
      validateFile: (file) => file.type.startsWith("image/"),
    },
    pdf: {
      accept: ".pdf",
      listType: "text",
      errorMessage: "Зөвхөн PDF файл оруулна уу!",
      validateFile: (file) =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf"),
    },
  };

  const currentConfig = config[type];

  const uploadProps = {
    accept: currentConfig.accept,
    listType: currentConfig.listType,
    multiple: multiple,
    maxCount: maxCount,
    fileList: fileList,
    onRemove: (file) => {
      const index = fileList.indexOf(file);
      const newFileList = fileList.slice();
      newFileList.splice(index, 1);
      setFileList(newFileList);
    },
    beforeUpload: (file) => {
      const isValid = currentConfig.validateFile(file);
      if (!isValid) {
        messageApi?.error(currentConfig.errorMessage);
        return false;
      }

      const newFile = {
        uid: file.uid || `${Date.now()}-${file.name}`,
        name: file.name,
        status: "done",
        originFileObj: file,
      };

      if (type === "image") {
        const reader = new FileReader();
        reader.onload = (e) => {
          newFile.url = e.target.result;
          newFile.thumbUrl = e.target.result;
          setFileList([...fileList, newFile]);
        };
        reader.readAsDataURL(file);
      } else {
        setFileList([...fileList, newFile]);
      }

      return false;
    },
  };

  if (type === "image") {
    return (
      <Upload {...uploadProps}>
        <div>
          <PlusOutlined />
          <div style={{ marginTop: 8 }}>Зураг оруулах</div>
        </div>
      </Upload>
    );
  }

  return (
    <Upload {...uploadProps}>
      <Button icon={<UploadOutlined />}>PDF оруулах</Button>
    </Upload>
  );
};

export default Index;