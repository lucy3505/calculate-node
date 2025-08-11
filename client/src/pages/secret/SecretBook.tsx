// export default function Secret() {
//   return <div>Secret</div>;
// }
import React, {
  ChangeEvent,
  useEffect,
  useState,
  MouseEventHandler,
  MouseEvent,
  ChangeEventHandler,
} from "react";
import { SecretSidebar } from "./SecretSidebar";
import {
  Alert,
  Button,
  Datepicker,
  Label,
  Radio,
  Select,
  TextInput,
  Textarea,
  Toast,
} from "flowbite-react";
import moment from "moment";
import { useDispatch } from "react-redux";
import {
  ISchedule,
  ISecret,
  createSchedule,
} from "../../redux/secret/secretSlice";
import { useAppDispatch } from "../../redux/store";
import { PayloadAction } from "@reduxjs/toolkit";
import { HiCheck } from "react-icons/hi";

export type ISecretTab = "book" | "";

interface IForm {
  scheduleTime?: string;
  duration?: string;
  needCome?: string;
  tool?: string;
  sm?: string;
  sOrm?: string;
  supplement?: string;
}

export const SecretBook = () => {
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState<IForm>({
    scheduleTime: moment(new Date()).format("YYYY-MM-DD HH:mm:ss"),
    duration: "",
    needCome: "",
    tool: "",
    sm: "",
    sOrm: "",
    supplement: "",
  });

  const dispatch = useAppDispatch();
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors: IForm = {};

    //验证duration
    if (!form.duration) {
      newErrors.supplement = "Duration is required";
    }

    // 验证SM
    if (!form.sm) {
      newErrors.sm = "SM is required";
    }

    // 验证come

    if (!form.needCome) {
      newErrors.sm = "needCome is required";
    }

    // 验证工具
    if (!form.tool && form.needCome === "true") {
      newErrors.tool = "Tool is required";
    }

    // 验证S或M
    if (!form.sOrm && form.sm === "true") {
      newErrors.sOrm = "S or M is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // 如果没有错误，提交表单
      console.log(form);
      setErrors({});
      return true;
    } else {
      return false;
    }
  };

  const handleDatepicker = (date: Date) => {
    console.log(date);
    setForm({
      ...form,
      scheduleTime: moment(date).format("YYYY-MM-DD HH:mm:ss"),
    });
  };
  const itemFormclass =
    "flex  gap-1 sm:flex-row flex-col justify-start sm:items-center sm:gap-4";

  // const tab = useSearchUrl<ISecretTab>("", "tab");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSelect = (e: ChangeEvent<HTMLSelectElement>) => {};

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(form);
    const res = validate();
    if (!res) return;
    const postForm = Object.fromEntries(
      Object.entries(form).filter(([key, value]) => value !== "")
    );

    const resultAction = await dispatch(createSchedule(postForm));

    if (createSchedule.fulfilled.match(resultAction)) {
      setForm({
        scheduleTime: moment(new Date()).format("YYYY-MM-DD HH:mm:ss"),
        duration: "",
        needCome: "",
        tool: "",
        sm: "",
        sOrm: "",
        supplement: "",
      });
      setSuccess(true);
      const commentData = (resultAction as PayloadAction<any>).payload;
      console.log("New comment data:", commentData);
    } else {
      console.log("Network error:");
    }
    console.log("submit", form);
  };

  return (
    <div className="min-h-screen flex flex-col w-full p-2">
      {success && (
        <Toast>
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-500 dark:bg-green-800 dark:text-green-200">
            <HiCheck className="h-5 w-5" />
          </div>
          <div className="ml-3 text-sm font-normal">
            Item moved successfully.
          </div>
          <Toast.Toggle />
        </Toast>
      )}

      <h1 className="text-center text-3xl my-7 font-semibold w-full">
        Schedule{" "}
      </h1>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 mx-auto  transition-all"
      >
        <div className={itemFormclass}>
          <label className="min-w-[150px] flex-sta">Schedule Time:</label>
          <Datepicker
            color="success"
            //  onClick={handleDatepicker}
            onSelectedDateChanged={handleDatepicker}
            name="scheduleTime"
            value={form.scheduleTime}
          />
        </div>
        <div className={itemFormclass}>
          <label className="min-w-[150px]">Duration:</label>
          <Select
            name="duration"
            onChange={handleChange}
            color="success"
            value={form.duration}
          >
            <option value="noTime">Select a time</option>
            <option value="0.5 hour">0.5h</option>
            <option value="1 hour">1h</option>
            <option value="1.5 hour">1.5h</option>
            <option value="2 hour">2h</option>
            <option value="2.5 hour">2.5h</option>
            <option value="3 hour">3h</option>
          </Select>
        </div>
        <div className={itemFormclass}>
          <label className="min-w-[150px]">Need Come:</label>
          <div className="flex items-center gap-4">
            <Radio
              id="needComeYes"
              name="needCome"
              value="yes"
              onChange={handleChange}
              color="success"
              checked={form.needCome === "yes"}
            />
            <Label htmlFor="needComeYes">Yes</Label>
            <Radio
              id="needComeNo"
              name="needCome"
              value="no"
              onChange={handleChange}
              color="success"
              checked={form.needCome === "no"}
            />
            <Label htmlFor="needComeNo">No</Label>
          </div>
        </div>

        <div
          className={`${itemFormclass} transition-all duration-500 overflow-hidden ${
            form.needCome === "yes"
              ? "max-h-full opacity-100 "
              : "max-h-0 opacity-0 mb-[-24px]"
          }`}
        >
          <label className="min-w-[150px]">Need tool:</label>
          <div className="flex items-center gap-4">
            <Radio
              id="tool"
              name="tool"
              value="yes"
              onChange={handleChange}
              checked={form.tool === "yes"}
            />
            <Label>Yes</Label>
            <Radio
              id="notool"
              name="tool"
              value="no"
              onChange={handleChange}
              checked={form.tool === "no"}
            />
            <Label htmlFor="united-state">No</Label>
          </div>
        </div>

        <div className={itemFormclass}>
          <label className="min-w-[150px]">Need SM:</label>
          <div className="flex items-center gap-4">
            <Radio
              id="sm"
              name="sm"
              onChange={handleChange}
              checked={form.sm === "yes"}
              value="yes"
            />
            <Label>Yes</Label>
            <Radio
              id="sm2"
              name="sm"
              onChange={handleChange}
              checked={form.sm === "no"}
              value="no"
            />
            <Label htmlFor="united-state">No</Label>
          </div>
        </div>
        <div
          className={`${itemFormclass} transition-all duration-300 overflow-hidden ${
            form.sm === "yes"
              ? "max-h-full opacity-100 "
              : "max-h-0 opacity-0 mb-[-24px]"
          }`}
        >
          <label className="min-w-[150px]">S or M:</label>
          <div className="flex items-center gap-4">
            <Radio
              id="s"
              name="sOrm"
              value="S"
              onChange={handleChange}
              checked={form.sOrm === "S"}
            />
            <Label>S</Label>
            <Radio
              id="m"
              name="sOrm"
              value="M"
              onChange={handleChange}
              checked={form.sOrm === "M"}
            />
            <Label htmlFor="united-state">M</Label>
          </div>
        </div>
        <div className={itemFormclass}>
          <label className="min-w-[150px]">Supplement:</label>
          <Textarea
            name="supplement"
            color="success"
            onChange={handleChange}
            value={form.supplement}
          />
        </div>
        <Button type="submit">submit</Button>
      </form>
      {Object.keys(errors).length !== 0 && (
        <Alert color="failure">
          {errors[Object.keys(errors)[0] as keyof typeof errors]}
        </Alert>
      )}
    </div>
  );
};
