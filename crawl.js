// const puppeteer = require("puppeteer");
import puppeteer from "puppeteer";

async function fillForm() {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  // 打开网页
  await page.goto("http://localhost:5173");

  // 填写表单
  await page.type("#name1", "John"); // 假设 firstName 是输入框的 id
  await page.type("#lastName", "Doe"); // 假设 lastName 是输入框的 id

  // 提交表单
  //   await page.click("#submit"); // 假设 submit 是提交按钮的 id

  //   await browser.close();
}
fillForm();
