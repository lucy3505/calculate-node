import Book from "../models/book.model.js";
import Post from "../models/post.model.js";
import { errorHandler } from "../utils/error.js";
import nodemailer from "nodemailer";

export const create = async (req, res, next) => {
  if (!req.user.isAdmin) {
    return next(errorHandler(403, "you are not allowed to create a book"));
  }
  // if (!req.body.title || !req.body.content) {
  //   return next(errorHandler(400, "please provide all required fields"));
  // }
  // const slug = req.body.title
  //   .split(" ")
  //   .join("-")
  //   .toLowerCase()
  //   .replace(/[^a-zA-Z0-9]/g, "-");
  console.log(req.body);
  const newSchedule = new Book({ ...req.body });
  try {
    const schedule = await newSchedule.save();
    res.status(201).json(schedule);
    sendEmail({ data: req.body, user: req.user }).catch(console.error);
  } catch (error) {
    next(errorHandler(500, error.message));
  }
};

async function sendEmail({ data = {}, user }) {
  console.log("sendEmail----");
  console.log("user---", user);
  // 创建一个 SMTP 传输器
  let transporter = nodemailer.createTransport({
    host: "smtp.zoho.com", // 你的 SMTP 服务器地址
    port: 587,
    secure: false, // 如果是 true，则端口号应为 465
    auth: {
      user: "noreply@lovematters.love", // 你的邮箱地址
      pass: process.env.EMIAL_PASSWORD, // 你的邮箱密码
    },
  });

  // 设置邮件内容
  let mailOptions = {
    from: "noreply@lovematters.love", // 发件人地址
    to: `${
      user.email === "cy@gmail.com"
        ? "13022112163@163.com"
        : "chenyao16887@163.com"
    }`, // 收件人地址
    subject: `Schedule:${data.scheduleTime}`, // 邮件主题
    text: "", // 邮件正文（纯文本）
    html: `  <table style="border: 1px solid black; border-collapse: collapse;">
    ${Object.entries(data)
      .map(
        ([key, value]) => `
      <tr>
        <th style="text-align: right; border: 1px solid black; padding: 5px;">${key}:  </th>
        <td style="border: 1px solid black; padding: 5px;">${value}</td>
      </tr>
    `
      )
      .join("")}
  </table>`, // 邮件正文（HTML）
  };

  // 发送邮件
  let info = await transporter.sendMail(mailOptions);

  console.log("Message sent: %s", info.messageId);
}
